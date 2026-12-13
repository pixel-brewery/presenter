// #region Imports

import {
    createTrackableSignal,
    type ITrackableSignal,
    type TrackableSignalOptions,
    type WritableSignal,
} from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';

// #endregion

/**
 * Tracks writes to an existing signal or to a new signal created from an initial value.
 *
 * @remarks
 * An existing writable signal keeps its identity; its own `set()` and `update()` are replaced with
 * recording methods. The history, `canUndo` and `canRedo` are tracked by Svelte.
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
    return createTrackableSignal<T>(svelteReactivity, source, options);
}
