// #region Imports

import { computed, isWritableSignal, signal } from '@angular/core';
import type { IReactivity, ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * {@link IReactivity} backed by Angular signals.
 *
 * @remarks
 * Presenters, commands and behaviors created through this reactivity hold native Angular signals, so
 * templates, `computed`, `effect` and `afterRenderEffect` track them without a bridge. Angular signals
 * need no injection context, so presenter state can be created anywhere.
 *
 * @public
 */
export const angularReactivity: IReactivity = {
    signal<T>(initialValue: T): WritableSignal<T> {
        return signal(initialValue);
    },
    computed<T>(computation: () => T): ReadonlySignal<T> {
        return computed(computation);
    },
    isWritableSignal<T>(value: WritableSignal<T> | T): value is WritableSignal<T> {
        return isWritableSignal(value);
    },
};
