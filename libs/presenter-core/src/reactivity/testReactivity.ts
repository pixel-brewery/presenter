// #region Imports

import {
    computed as preactComputed,
    signal as preactSignal,
    type Signal as PreactSignal,
} from '@preact/signals-core';
import type { IReactivity } from './interfaces/IReactivity.js';
import type { ReadonlySignal } from './ReadonlySignal.js';
import type { WritableSignal } from './WritableSignal.js';

// #endregion

const WRITABLE: unique symbol = Symbol('testReactivity.writable');

/**
 * Reactivity used by the core specs, backed by Preact Signals; excluded from the published build.
 *
 * @internal
 */
export const testReactivity: IReactivity = {
    signal<T>(initialValue: T): WritableSignal<T> {
        const state: PreactSignal<T> = preactSignal(initialValue);
        const read = (): T => state.value;
        const readonly = Object.assign((): T => state.value, {});

        return Object.assign(read, {
            [WRITABLE]: true,
            set: (value: T): void => {
                state.value = value;
            },
            update: (updateFn: (value: T) => T): void => {
                state.value = updateFn(state.peek());
            },
            asReadonly: (): ReadonlySignal<T> => readonly,
        });
    },
    computed<T>(computation: () => T): ReadonlySignal<T> {
        const state = preactComputed(computation);

        return (): T => state.value;
    },
    isWritableSignal<T>(value: WritableSignal<T> | T): value is WritableSignal<T> {
        return typeof value === 'function' && WRITABLE in value;
    },
};
