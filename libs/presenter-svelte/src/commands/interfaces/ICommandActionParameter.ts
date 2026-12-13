// #region Imports

import type { CommandBindings, ICommandBindingOptions } from '@pixel-brewery/presenter-browser';

// #endregion

/**
 * Parameter of the {@link commandAction} Svelte action: the bindings plus the options of the binding.
 *
 * @public
 */
export interface ICommandActionParameter extends ICommandBindingOptions {
    // #region Properties

    /**
     * The event-to-command bindings, for example `{ click: presenter.saveCommand }`.
     *
     * @public
     * @readonly
     */
    readonly bindings: CommandBindings;

    // #endregion
}
