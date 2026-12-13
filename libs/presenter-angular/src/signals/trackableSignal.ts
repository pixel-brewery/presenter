// #region Imports

import type { WritableSignal } from '@angular/core';
import {
    createTrackableSignal,
    type ITrackableSignal,
    type TrackableSignalOptions,
} from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Tracks writes to an existing signal or a new signal created from an initial value.
 *
 * @remarks
 * An existing writable signal keeps its identity. Its own `set()` and `update()` methods are
 * replaced with non-enumerable tracking methods; Angular's signal prototype is unchanged.
 * Undo and redo restore snapshots without recording another write. After `clear()`, the next
 * write starts a new history from the then-current value.
 *
 * @public
 * @typeParam T - The signal value type.
 * @param source - The writable signal to wrap or its initial value.
 * @param options - History capacity and optional recording filter.
 * @returns The signal and its reactive history controls.
 */
export function trackableSignal<T>(
    source: WritableSignal<T> | T,
    options?: TrackableSignalOptions<T>,
): ITrackableSignal<T> {
    return createTrackableSignal<T>(angularReactivity, source, options);
}
