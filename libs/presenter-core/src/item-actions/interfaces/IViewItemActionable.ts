// #region Imports

import type { AsyncCommand } from '../../commands/AsyncCommand.js';
import type { Command } from '../../commands/Command.js';
import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { IViewItemAction } from './IViewItemAction.js';
import type { IViewItemActionSelection } from './IViewItemActionSelection.js';

// #endregion

/**
 * Presenter-facing contract for registered contextual item actions.
 *
 * @public
 */
export interface IViewItemActionable {
    // #region Properties

    /**
     * The available actions in menu order.
     *
     * @public
     * @readonly
     */
    readonly viewItemActions: ReadonlySignal<ReadonlyArray<IViewItemAction>>;

    /**
     * Runs the `open` hook of an available action, identified by its id.
     *
     * @public
     * @readonly
     */
    readonly openViewItemActionCommand: Command<string>;

    /**
     * Executes an available action for a current view item; failures go to the error handler.
     *
     * @public
     * @readonly
     */
    readonly executeViewItemActionCommand: AsyncCommand<IViewItemActionSelection>;

    // #endregion
}
