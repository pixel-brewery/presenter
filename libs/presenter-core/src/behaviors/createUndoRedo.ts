// #region Imports

import { createCommand } from '../commands/createCommand.js';
import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import { createTrackableSignal } from '../signals/createTrackableSignal.js';
import type { ITrackableSignal } from '../signals/interfaces/ITrackableSignal.js';
import type { TrackableSignalOptions } from '../signals/TrackableSignalOptions.js';
import type { ITrackable } from './interfaces/ITrackable.js';
import { trackableStates } from './trackableStates.js';

// #endregion

/**
 * Creates a tracked model on an explicit reactivity and connects its history to the presenter's
 * undo and redo commands and gates.
 *
 * @remarks
 * Adapters expose this as `withUndoRedo(host, initialValue, options)`. Call it once from the concrete
 * presenter's constructor, before reading its Trackable members.
 *
 * @public
 * @typeParam TModel - The model value retained in history.
 * @param reactivity - The reactivity that owns the history and commands.
 * @param host - The presenter to configure.
 * @param initialValue - The initial model value, or an existing writable signal to track.
 * @param options - Optional history capacity and recording filters.
 * @returns The tracked model owned by the presenter.
 */
export function createUndoRedo<TModel>(
    reactivity: IReactivity,
    host: ITrackable,
    initialValue: WritableSignal<TModel> | TModel,
    options?: TrackableSignalOptions<TModel>,
): ITrackableSignal<TModel> {
    const trackable = createTrackableSignal(reactivity, initialValue, options);

    trackableStates.set(host, {
        ref: trackable as ITrackableSignal<unknown>,
        undoCommand: createCommand<void>(reactivity, () => trackable.undo(), trackable.canUndo),
        redoCommand: createCommand<void>(reactivity, () => trackable.redo(), trackable.canRedo),
    });

    return trackable;
}
