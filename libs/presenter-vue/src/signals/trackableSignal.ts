// #region Imports

import {
    createTrackableSignal,
    type ITrackableSignal,
    type TrackableSignalOptions,
    type WritableSignal,
} from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Creates a Vue-reactive signal that records its writes in an undo and redo history.
 *
 * @public
 * @typeParam T - The signal value type.
 * @param source - The initial value, or an existing writable signal of this adapter to track.
 * @param options - Optional history capacity and recording filters.
 * @returns The trackable signal.
 */
export function trackableSignal<T>(
    source: WritableSignal<T> | T,
    options?: TrackableSignalOptions<T>,
): ITrackableSignal<T> {
    return createTrackableSignal<T>(vueReactivity, source, options);
}
