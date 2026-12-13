// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { WritableSignal } from '../../reactivity/WritableSignal.js';
import type { ITrackableSignalRecord } from './ITrackableSignalRecord.js';

// #endregion

/**
 * A writable signal with a bounded history and undo/redo operations.
 *
 * @public
 * @typeParam T - The signal value type.
 */
export interface ITrackableSignal<T> {
    // #region Properties

    /**
     * The underlying writable signal; its `set()` and `update()` methods record changes.
     *
     * @public
     */
    readonly value: WritableSignal<T>;

    /**
     * Recorded snapshots from oldest to newest, including the current history position.
     *
     * @public
     */
    readonly history: ReadonlySignal<Array<ITrackableSignalRecord<T>>>;

    /**
     * Whether a previous snapshot can be restored.
     *
     * @public
     */
    readonly canUndo: ReadonlySignal<boolean>;

    /**
     * Whether an undone snapshot can be restored.
     *
     * @public
     */
    readonly canRedo: ReadonlySignal<boolean>;

    // #endregion

    // #region Methods

    /**
     * Restores the preceding recorded value when one exists.
     *
     * @public
     */
    undo(): void;

    /**
     * Restores the next undone value when one exists.
     *
     * @public
     */
    redo(): void;

    /**
     * Retains only the latest recorded value and discards the redo history.
     *
     * @public
     */
    reset(): void;

    /**
     * Discards all snapshots without changing the signal value.
     *
     * @public
     */
    clear(): void;

    // #endregion
}
