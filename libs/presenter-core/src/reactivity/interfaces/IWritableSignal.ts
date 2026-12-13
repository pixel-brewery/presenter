// #region Imports

import type { ReadonlySignal } from '../ReadonlySignal.js';
import type { IReadonlySignal } from './IReadonlySignal.js';

// #endregion

/**
 * Framework-neutral write contract of a signal.
 *
 * @remarks
 * This is the default shape of {@link WritableSignal}. Writing a value that is identical to the
 * current one (`Object.is`) does not notify dependents.
 *
 * @public
 * @typeParam T - The value type.
 */
export interface IWritableSignal<T> extends IReadonlySignal<T> {
    // #region Methods

    /**
     * Replaces the current value.
     *
     * @public
     * @param value - The new value.
     */
    set(value: T): void;

    /**
     * Replaces the current value with the result of a projection of it.
     *
     * @public
     * @param updateFn - Receives the current value and returns the next one.
     */
    update(updateFn: (value: T) => T): void;

    /**
     * Returns a read-only view of this signal.
     *
     * @public
     * @returns A signal that reads the same value but cannot write it.
     */
    asReadonly(): ReadonlySignal<T>;

    // #endregion
}
