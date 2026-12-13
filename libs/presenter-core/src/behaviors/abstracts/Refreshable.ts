// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { Command } from '../../commands/Command.js';
import { createCommand } from '../../commands/createCommand.js';
import type { IRefreshable } from '../interfaces/IRefreshable.js';
import type { PresenterBehaviorBase } from '../PresenterBehaviorBase.js';
import type { PresenterBehaviorReturn } from '../PresenterBehaviorReturn.js';

// #endregion

/**
 * Adds an explicit refresh command that is disabled while the presenter is loading.
 *
 * @public
 * @param base - The presenter class to extend.
 * @returns An abstract class that additionally implements {@link IRefreshable}.
 */
export function Refreshable<T extends PresenterBehaviorBase>(
    base: T,
): PresenterBehaviorReturn<T, IRefreshable> {
    abstract class RefreshablePresenter extends base implements IRefreshable {
        // #region Fields

        private readonly _canRefresh: ReadonlySignal<boolean> = this.reactivity.computed(
            () => !this.isLoading(),
        );
        private readonly _refreshCommand: Command<void> = createCommand<void>(
            this.reactivity,
            () => this.onExecuteRefresh(),
            this._canRefresh,
        );

        // #endregion

        // #region Properties

        /**
         * @inheritdoc
         *
         * @public
         * @readonly
         */
        public get canRefresh(): ReadonlySignal<boolean> {
            return this._canRefresh;
        }

        /**
         * @inheritdoc
         *
         * @public
         * @readonly
         */
        public get refreshCommand(): Command<void> {
            return this._refreshCommand;
        }

        // #endregion

        // #region Methods

        /**
         * @inheritdoc
         *
         * @public
         * @virtual
         */
        public onExecuteRefresh(): void {
            // Reloading belongs to the concrete presenter.
        }

        // #endregion
    }

    return RefreshablePresenter as PresenterBehaviorReturn<T, IRefreshable>;
}
