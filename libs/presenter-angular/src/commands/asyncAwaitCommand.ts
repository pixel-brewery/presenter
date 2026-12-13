// #region Imports

import type { Signal } from '@angular/core';
import {
    type AsyncAwaitCommand,
    createAsyncAwaitCommand,
    type LoadingRefSource,
} from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Creates a result-capturing {@link AsyncAwaitCommand} on Angular signals.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @typeParam R - The result type of the handler.
 * @param execute - The asynchronous handler returning the result; it starts synchronously inside {@link Command.execute}.
 * @param canExecute - Optional gate signal; the command is additionally blocked while executing.
 * @param loadingRef - Optional {@link LoadingRefSource} entered for the duration of the handler.
 * @returns A new result-capturing asynchronous command.
 */
export function asyncAwaitCommand<T = void, R = unknown>(
    execute: (parameter: T) => Promise<R>,
    canExecute?: Signal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncAwaitCommand<T, R> {
    return createAsyncAwaitCommand<T, R>(angularReactivity, execute, canExecute, loadingRef);
}
