// #region Imports

import { createCommand, type Command, type ReadonlySignal } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Creates a synchronous {@link Command} whose gate is a Preact signal.
 *
 * @remarks
 * Binds `createCommand` of the core to the Preact Signals reactivity, so `canExecute` is tracked by
 * {@link useSignalValue}, {@link useCommand} and every Preact `effect`.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The handler invoked by {@link Command.execute}.
 * @param canExecute - Optional signal gating execution; defaults to always executable.
 * @returns A new command.
 *
 * @example
 * ```typescript
 * private readonly _saveCommand = command(() => this.save(), this._canSave);
 * ```
 */
export function command<T = unknown>(
    execute: (parameter: T) => void,
    canExecute?: ReadonlySignal<boolean>,
): Command<T> {
    return createCommand<T>(preactReactivity, execute, canExecute);
}
