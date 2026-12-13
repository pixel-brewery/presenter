// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { Command } from '../../commands/Command.js';

// #endregion

/**
 * Commands and gates of a presenter whose model has undo and redo history.
 *
 * @public
 */
export interface ITrackable {
    // #region Properties

    /**
     * Command that restores the preceding recorded model value.
     *
     * @public
     */
    readonly undoCommand: Command<void>;

    /**
     * Command that restores the next value after an undo.
     *
     * @public
     */
    readonly redoCommand: Command<void>;

    /**
     * Whether an earlier recorded model value can be restored.
     *
     * @public
     */
    readonly canUndo: ReadonlySignal<boolean>;

    /**
     * Whether an undone model value can be restored.
     *
     * @public
     */
    readonly canRedo: ReadonlySignal<boolean>;

    // #endregion
}
