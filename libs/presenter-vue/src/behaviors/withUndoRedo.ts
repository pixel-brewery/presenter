// #region Imports

import {
    createUndoRedo,
    type ITrackable,
    type ITrackableSignal,
    type TrackableSignalOptions,
    type WritableSignal,
} from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Creates a tracked model and connects its history to the presenter's undo and redo commands and
 * gates.
 *
 * @remarks
 * Call it once from the constructor of a presenter composed with `Trackable`, before reading its
 * Trackable members.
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
    return createUndoRedo<TModel>(vueReactivity, host, initialValue, options);
}
