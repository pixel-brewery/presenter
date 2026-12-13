// #region Imports

import type { WritableSignal } from '@angular/core';
import {
    createUndoRedo,
    type ITrackable,
    type ITrackableSignal,
    type TrackableSignalOptions,
} from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Creates a tracked model and connects its history to the presenter's commands and gates.
 *
 * @remarks
 * Call once from the concrete presenter's constructor, before reading its Trackable members.
 *
 * @public
 * @typeParam TModel - The model value retained in history.
 * @param host - The presenter to configure.
 * @param initialValue - The initial model value, or an existing writable signal to track.
 * @param options - Optional history capacity and recording filters.
 * @returns The tracked model owned by the presenter.
 */
export function withUndoRedo<TModel>(
    host: ITrackable,
    initialValue: WritableSignal<TModel> | TModel,
    options?: TrackableSignalOptions<TModel>,
): ITrackableSignal<TModel> {
    return createUndoRedo<TModel>(angularReactivity, host, initialValue, options);
}
