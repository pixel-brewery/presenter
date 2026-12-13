// #region Imports

import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';

// #endregion

/**
 * A WPF-style command: a reactive `canExecute` gate paired with a synchronous `execute`.
 *
 * @remarks
 * `execute` invokes the handler synchronously in the caller's turn, so parameters that are only valid
 * during the triggering event (a `FileList`, a `DataTransfer`) are captured before the browser recycles
 * them.
 *
 * @public
 * @typeParam T - The parameter type passed to {@link Command.execute}.
 */
export type Command<T = void> = {
    // #region Properties

    /**
     * Indicates whether the command can currently be executed.
     */
    readonly canExecute: ReadonlySignal<boolean>;

    // #endregion

    // #region Methods

    /**
     * Executes the command when {@link Command.canExecute} is `true`; otherwise does nothing.
     *
     * @param parameter - The parameter handed to the handler.
     */
    execute(parameter: T): void;

    // #endregion
};
