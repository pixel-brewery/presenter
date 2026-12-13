// #region Imports

import {
    createUndoRedo,
    type ITrackable,
    type ITrackableSignal,
    type TrackableSignalOptions,
    type WritableSignal,
} from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Creates a tracked model and connects its history to the undo and redo commands of a
 * {@link Trackable} presenter.
 *
 * @remarks
 * Call it once from the concrete presenter's constructor, before reading its Trackable members.
 *
 * @public
 * @typeParam TModel - The model value retained in history.
 * @param host - The Trackable presenter to configure.
 * @param initialValue - The initial model value, or an existing writable signal to track.
 * @param options - Optional history capacity and recording filters.
 * @returns The tracked model owned by the presenter.
 *
 * @example
 * ```typescript
 * class NoteViewPresenter extends Trackable(ViewPresenter) {
 *     private readonly _note = withUndoRedo(this, '');
 * }
 * ```
 */
export function withUndoRedo<TModel>(
    host: ITrackable,
    initialValue: WritableSignal<TModel> | TModel,
    options?: TrackableSignalOptions<TModel>,
): ITrackableSignal<TModel> {
    return createUndoRedo<TModel>(preactReactivity, host, initialValue, options);
}
