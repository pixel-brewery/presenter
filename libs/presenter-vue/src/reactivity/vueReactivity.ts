// #region Imports

import type { IReactivity, ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import { computed, shallowRef, type ShallowRef } from 'vue';

// #endregion

const WRITABLE: unique symbol = Symbol.for('@pixel-brewery/presenter-vue.writable');

/**
 * Wraps a Vue ref in the callable read contract.
 *
 * @param source - The ref or computed ref to read.
 * @returns A function that reads `source.value` and therefore tracks it in Vue's active effect.
 */
function readable<T>(source: { readonly value: T }): ReadonlySignal<T> {
    return ((): T => source.value) as ReadonlySignal<T>;
}

/**
 * {@link IReactivity} backed by Vue's own reactivity system.
 *
 * @remarks
 * A writable signal is a function that reads `.value` of a `shallowRef`; a computed signal reads a
 * Vue `computed`. Calling either inside a template, `computed`, `watch` or `watchEffect` therefore
 * registers a native Vue dependency, so `presenter.isLoading()` in a template re-renders the
 * component without a bridge.
 *
 * Values are stored shallowly and never converted to reactive proxies, which matches the
 * replace-on-write semantics of signals. Writes compare with `Object.is` against an untracked copy
 * of the current value, so `set` and `update` never register a dependency in the effect that calls
 * them. Computed signals evaluate lazily and propagate only changed values (`Object.is`). `set`,
 * `update` and `asReadonly` are configurable, non-enumerable own properties, so decorators such as
 * `createTrackableSignal` can replace them.
 *
 * @public
 */
export const vueReactivity: IReactivity = {
    signal<T>(initialValue: T): WritableSignal<T> {
        // Assigned after creation: `shallowRef(value)` would return `value` itself when it is a Vue ref.
        const state = shallowRef<T>() as ShallowRef<T>;
        state.value = initialValue;

        let current: T = initialValue;
        const readonly = readable<T>(state);
        const read = readable<T>(state) as WritableSignal<T>;

        return Object.defineProperties(read, {
            [WRITABLE]: { value: true, enumerable: false },
            set: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (value: T): void => {
                    if (!Object.is(current, value)) {
                        current = value;
                        state.value = value;
                    }
                },
            },
            update: {
                configurable: true,
                enumerable: false,
                writable: true,
                value: (updateFn: (value: T) => T): void => {
                    read.set(updateFn(current));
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
        return readable<T>(computed(computation));
    },
    isWritableSignal<T>(value: WritableSignal<T> | T): value is WritableSignal<T> {
        return typeof value === 'function' && WRITABLE in value;
    },
};
