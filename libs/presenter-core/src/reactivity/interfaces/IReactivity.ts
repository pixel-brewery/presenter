// #region Imports

import type { ReadonlySignal } from '../ReadonlySignal.js';
import type { WritableSignal } from '../WritableSignal.js';

// #endregion

/**
 * Port through which the portable presenter runtime creates reactive state.
 *
 * @remarks
 * Each adapter implements this port with its native reactivity so that templates, components and
 * effects of that framework track presenter state without a bridge. Implementations must use
 * `Object.is` equality for both writable and computed signals, evaluate computed signals lazily and
 * keep reads synchronous.
 *
 * @public
 */
export interface IReactivity {
    // #region Methods

    /**
     * Creates a writable signal.
     *
     * @public
     * @typeParam T - The value type.
     * @param initialValue - The initial value.
     * @returns A writable signal holding `initialValue`.
     */
    signal<T>(initialValue: T): WritableSignal<T>;

    /**
     * Creates a computed signal that derives its value from the signals it reads.
     *
     * @public
     * @typeParam T - The value type.
     * @param computation - Pure function deriving the value.
     * @returns A read-only signal that recomputes when a dependency changes.
     */
    computed<T>(computation: () => T): ReadonlySignal<T>;

    /**
     * Determines whether a value is a writable signal created by this reactivity.
     *
     * @public
     * @typeParam T - The value type.
     * @param value - The candidate.
     * @returns `true` when `value` is a writable signal of this adapter.
     */
    isWritableSignal<T>(value: WritableSignal<T> | T): value is WritableSignal<T>;

    // #endregion
}
