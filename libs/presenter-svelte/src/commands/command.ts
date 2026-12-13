// #region Imports

import { createCommand, type Command, type ReadonlySignal } from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';

// #endregion

/**
 * Creates a synchronous {@link Command} whose gate is tracked by Svelte.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The handler invoked by {@link Command.execute}.
 * @param canExecute - Optional signal gating execution; defaults to always executable.
 * @returns A new command.
 *
 * @example
 * ```typescript
 * public readonly saveCommand = command(() => this.save(), this.canSave);
 * ```
 */
export function command<T = unknown>(
    execute: (parameter: T) => void,
    canExecute?: ReadonlySignal<boolean>,
): Command<T> {
    return createCommand<T>(svelteReactivity, execute, canExecute);
}
