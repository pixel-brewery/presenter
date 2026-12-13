// #region Imports

import { createCommand, type Command, type ReadonlySignal } from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Creates a synchronous {@link Command} whose gate is Vue-reactive.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The handler invoked by `execute` while the command can execute.
 * @param canExecute - Optional signal gating execution; defaults to always executable.
 * @returns A new command.
 *
 * @example
 * ```typescript
 * public readonly selectCommand = command<string>((id) => this._selectedId.set(id));
 * ```
 */
export function command<T = unknown>(
    execute: (parameter: T) => void,
    canExecute?: ReadonlySignal<boolean>,
): Command<T> {
    return createCommand<T>(vueReactivity, execute, canExecute);
}
