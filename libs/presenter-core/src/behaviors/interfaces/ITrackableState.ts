// #region Imports

import type { Command } from '../../commands/Command.js';
import type { ITrackableSignal } from '../../signals/interfaces/ITrackableSignal.js';

// #endregion

/**
 * State shared privately by the Trackable mixin and its setup factory.
 *
 * @internal
 */
export interface ITrackableState {
    // #region Properties

    /**
     * The tracked model whose history the commands drive.
     *
     * @internal
     */
    readonly ref: ITrackableSignal<unknown>;

    /**
     * Command that restores the previous history entry.
     *
     * @internal
     */
    readonly undoCommand: Command<void>;

    /**
     * Command that reapplies the next undone history entry.
     *
     * @internal
     */
    readonly redoCommand: Command<void>;

    // #endregion
}
