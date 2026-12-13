// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { Command } from '../../commands/Command.js';
import type { ITrackable } from '../interfaces/ITrackable.js';
import type { PresenterBehaviorBase } from '../PresenterBehaviorBase.js';
import type { PresenterBehaviorReturn } from '../PresenterBehaviorReturn.js';
import type { ITrackableState } from '../interfaces/ITrackableState.js';
import { trackableStates } from '../trackableStates.js';

// #endregion

/**
 * Adds undo and redo commands for a model configured through `withUndoRedo`.
 *
 * @remarks
 * The factory owns the model and commands; this mixin exposes them to the View and clears the
 * history when its presenter is disposed.
 *
 * @public
 * @param base - The presenter class to extend.
 * @returns An abstract class that additionally implements {@link ITrackable}.
 */
export function Trackable<T extends PresenterBehaviorBase>(
    base: T,
): PresenterBehaviorReturn<T, ITrackable> {
    abstract class TrackablePresenter extends base implements ITrackable {
        // #region Properties

        /**
         * @inheritdoc
         *
         * @public
         * @readonly
         */
        public get undoCommand(): Command<void> {
            return this.getState().undoCommand;
        }

        /**
         * @inheritdoc
         *
         * @public
         * @readonly
         */
        public get redoCommand(): Command<void> {
            return this.getState().redoCommand;
        }

        /**
         * @inheritdoc
         *
         * @public
         * @readonly
         */
        public get canUndo(): ReadonlySignal<boolean> {
            return this.getState().ref.canUndo;
        }

        /**
         * @inheritdoc
         *
         * @public
         * @readonly
         */
        public get canRedo(): ReadonlySignal<boolean> {
            return this.getState().ref.canRedo;
        }

        // #endregion

        // #region Methods

        /**
         * Releases undo and redo history before disposing the presenter.
         *
         * @public
         * @override
         */
        public override dispose(): void {
            trackableStates.get(this)?.ref.clear();

            super.dispose();
        }

        /**
         * Resolves the model configured by the concrete presenter's setup factory.
         *
         * @returns The configured model and commands.
         * @throws Error when the presenter did not call `withUndoRedo()` during construction.
         */
        private getState(): ITrackableState {
            const state = trackableStates.get(this);

            if (!state) {
                throw new Error(
                    'withUndoRedo() must be called in the constructor before accessing Trackable properties.',
                );
            }

            return state;
        }

        // #endregion
    }

    return TrackablePresenter as PresenterBehaviorReturn<T, ITrackable>;
}
