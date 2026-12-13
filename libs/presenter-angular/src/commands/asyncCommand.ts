// #region Imports

import type { Signal } from '@angular/core';
import {
    type AsyncCommand,
    createAsyncCommand,
    type LoadingRefSource,
} from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Creates a fire-and-forget {@link AsyncCommand} on Angular signals.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The asynchronous handler; it starts synchronously inside {@link Command.execute}.
 * @param canExecute - Optional gate signal; the command is additionally blocked while executing.
 * @param loadingRef - Optional {@link LoadingRefSource} entered for the duration of the handler.
 * @returns A new asynchronous command.
 */
export function asyncCommand<T = unknown>(
    execute: (parameter: T) => Promise<void>,
    canExecute?: Signal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncCommand<T> {
    return createAsyncCommand<T>(angularReactivity, execute, canExecute, loadingRef);
}
