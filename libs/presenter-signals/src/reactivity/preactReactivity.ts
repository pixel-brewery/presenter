// #region Imports

import type { IReactivity, ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import {
    computed as preactComputed,
    signal as preactSignal,
    type ReadonlySignal as PreactReadonlySignal,
    type Signal as PreactSignal,
} from '@preact/signals-core';

// #endregion

const SOURCE: unique symbol = Symbol.for('@pixel-brewery/presenter-signals.source');
const WRITABLE: unique symbol = Symbol.for('@pixel-brewery/presenter-signals.writable');

/**
 * Wraps a Preact signal in the callable read contract and records its source for {@link toPreactSignal}.
 *
 * @param source - The Preact signal to read.
 * @returns A function that reads the signal's value and tracks it in Preact's reactive context.
 */
function readable<T>(source: PreactReadonlySignal<T>): ReadonlySignal<T> {
    return Object.defineProperty((): T => source.value, SOURCE, {
        value: source,
        enumerable: false,
    }) as ReadonlySignal<T>;
}

/**
 * `IReactivity` backed by Preact Signals (`@preact/signals-core`).
 *
 * @remarks
 * Every signal is a function that reads `.value` of an underlying Preact signal, so reads inside a
 * Preact `effect`, `computed` or a component rendered with `@preact/signals` are tracked. React,
 * Preact and Svelte adapters share this reactivity and bridge it to their render cycle. Writes use
 * `Object.is` equality and computed signals evaluate lazily.
 *
 * @public
 */
export const preactReactivity: IReactivity = {
    signal<T>(initialValue: T): WritableSignal<T> {
        const state: PreactSignal<T> = preactSignal(initialValue);
        const readonly = readable<T>(state);
        const read = readable<T>(state) as WritableSignal<T>;

        return Object.defineProperties(read, {
            [WRITABLE]: { value: true, enumerable: false },
            set: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (value: T): void => {
                    if (!Object.is(state.peek(), value)) {
                        state.value = value;
                    }
                },
            },
            update: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (updateFn: (value: T) => T): void => {
                    read.set(updateFn(state.peek()));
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
        return readable<T>(preactComputed(computation));
    },
    isWritableSignal<T>(value: WritableSignal<T> | T): value is WritableSignal<T> {
        return typeof value === 'function' && WRITABLE in value;
    },
};
