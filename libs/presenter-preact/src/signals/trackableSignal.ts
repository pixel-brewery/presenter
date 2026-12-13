// #region Imports

import {
    createTrackableSignal,
    type ITrackableSignal,
    type TrackableSignalOptions,
    type WritableSignal,
} from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Tracks writes to an existing Preact-backed signal, or to a new one created from an initial value,
 * with undo and redo history.
 *
 * @public
 * @typeParam T - The signal value type.
 * @param source - The writable signal to wrap or its initial value.
 * @param options - History capacity (default `100`, at least `1`) and optional recording filter.
 * @returns The signal and its reactive history controls.
 */
export function trackableSignal<T>(
    source: WritableSignal<T> | T,
    options?: TrackableSignalOptions<T>,
): ITrackableSignal<T> {
    return createTrackableSignal<T>(preactReactivity, source, options);
}
