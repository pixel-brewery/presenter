// #region Imports

import type { IReactivity, ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import { preactReactivity, toPreactSignal } from '@pixel-brewery/presenter-signals';
import { effect, type ReadonlySignal as PreactReadonlySignal } from '@preact/signals-core';
import { untrack } from 'svelte';
import { createSubscriber } from 'svelte/reactivity';

// #endregion

const WRITABLE: unique symbol = Symbol('@pixel-brewery/presenter-svelte.writable');

/**
 * Creates the Svelte subscription of one Preact signal.
 *
 * @remarks
 * Svelte starts the subscription when the first effect, `$derived` or template reads the signal and
 * stops it after the last one was destroyed. While it runs, a Preact `effect` observes the signal and
 * invalidates every Svelte reader on change. The initial run only establishes the dependency: the
 * reader has just read the current value.
 *
 * @param source - The Preact signal to observe.
 * @returns A function that registers the active Svelte reaction as a reader.
 */
function subscribeTo<T>(source: PreactReadonlySignal<T>): () => void {
    return createSubscriber((update) => {
        let initialRun = true;

        return effect(() => {
            void source.value;

            if (initialRun) {
                initialRun = false;

                return;
            }

            update();
        });
    });
}

/**
 * Wraps a Preact signal in the callable read contract and registers every read with Svelte.
 *
 * @remarks
 * The value is read outside Svelte's tracking, so the signals a computed reads while it re-evaluates
 * inside a Svelte reaction do not subscribe that reaction a second time; the computed's own
 * subscription already covers them. Preact still tracks the read, so presenter computeds compose.
 *
 * @param source - The Preact signal to read.
 * @param subscribe - The Svelte subscription shared by every view of the signal.
 * @returns A function that reads the signal's value.
 */
function readable<T>(source: PreactReadonlySignal<T>, subscribe: () => void): ReadonlySignal<T> {
    return (): T => {
        subscribe();

        return untrack(() => source.value);
    };
}

/**
 * {@link IReactivity} whose signals are tracked by Svelte 5 runes.
 *
 * @remarks
 * The state lives in `preactReactivity`; every signal additionally registers its reads with
 * Svelte through `createSubscriber` from `svelte/reactivity`. Reading `presenter.isLoading()` in a
 * template, `$derived` or `$effect` therefore updates when the value changes, and presenter computeds
 * and Preact effects keep tracking the same signals. A Svelte subscription exists only while at least
 * one Svelte reader is alive.
 *
 * Writable signals are callables with own, configurable, writable and non-enumerable `set`, `update`
 * and `asReadonly` members, so `createTrackableSignal` can replace `set` and `update` on the signal
 * itself. Writes use `Object.is` equality and computed signals evaluate lazily. Outside a component
 * the signals behave like plain Preact-backed signals.
 *
 * @public
 */
export const svelteReactivity: IReactivity = {
    signal<T>(initialValue: T): WritableSignal<T> {
        const inner = preactReactivity.signal(initialValue);
        const source = toPreactSignal(inner);
        const subscribe = subscribeTo(source);
        const readonly = readable(source, subscribe);
        const read = readable(source, subscribe) as WritableSignal<T>;

        return Object.defineProperties(read, {
            [WRITABLE]: { value: true, enumerable: false },
            set: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (value: T): void => {
                    inner.set(value);
                },
            },
            update: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (updateFn: (value: T) => T): void => {
                    read.set(updateFn(source.peek()));
                },
            },
            asReadonly: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (): ReadonlySignal<T> => readonly,
            },
        });
    },
    computed<T>(computation: () => T): ReadonlySignal<T> {
        const source = toPreactSignal(preactReactivity.computed(computation));

        return readable(source, subscribeTo(source));
    },
    isWritableSignal<T>(value: WritableSignal<T> | T): value is WritableSignal<T> {
        return typeof value === 'function' && WRITABLE in value;
    },
};
