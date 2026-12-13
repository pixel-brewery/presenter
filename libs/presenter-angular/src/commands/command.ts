// #region Imports

import type { Signal } from '@angular/core';
import { type Command, createCommand } from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Creates a synchronous {@link Command} on Angular signals.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The handler invoked synchronously by {@link Command.execute}.
 * @param canExecute - Optional gate signal; the command is always executable without it.
 * @returns A new command.
 */
export function command<T = unknown>(
    execute: (parameter: T) => void,
    canExecute?: Signal<boolean>,
): Command<T> {
    return createCommand<T>(angularReactivity, execute, canExecute);
}
