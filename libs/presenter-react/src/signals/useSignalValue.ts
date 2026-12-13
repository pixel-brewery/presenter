// #region Imports

import type { ReadonlySignal } from '@pixel-brewery/presenter-core';
import { effect, untracked } from '@preact/signals-core';
import { useCallback, useSyncExternalStore } from 'react';

// #endregion

/**
 * Reads a presenter signal during render and re-renders the component whenever its value changes.
 *
 * @remarks
 * Subscribes through `useSyncExternalStore` with a Preact Signals `effect`, so concurrent rendering
 * never tears. The subscription is stable per signal and is replaced when another signal is passed.
 * The value is read untracked, so rendering never subscribes an enclosing reactive context.
 *
 * @public
 * @typeParam T - The value type.
 * @param signal - A signal created by the Preact Signals reactivity, for example a presenter getter or a command's `canExecute`.
 * @returns The current value of the signal.
 *
 * @example
 * ```typescript
 * const count = useSignalValue(presenter.count);
 * ```
 */
export function useSignalValue<T>(signal: ReadonlySignal<T>): T {
    const subscribe = useCallback(
        (onStoreChange: () => void): (() => void) => {
            let initialRun = true;

            return effect(() => {
                signal();

                if (initialRun) {
                    initialRun = false;

                    return;
                }

                onStoreChange();
            });
        },
        [signal],
    );
    const getSnapshot = useCallback((): T => untracked(signal), [signal]);

    return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
