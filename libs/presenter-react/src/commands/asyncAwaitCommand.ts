// #region Imports

import {
    createAsyncAwaitCommand,
    type AsyncAwaitCommand,
    type LoadingRefSource,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Creates an {@link AsyncAwaitCommand} that records the result and error of its last execution in
 * Preact signals.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @typeParam R - The result type of the handler.
 * @param execute - The asynchronous handler whose outcome is recorded.
 * @param canExecute - Optional signal gating execution in addition to the not-executing gate.
 * @param loadingRef - Optional loading reference, or a presenter exposing one, entered while running.
 * @returns A new asynchronous command that records its result and error.
 */
export function asyncAwaitCommand<T = void, R = unknown>(
    execute: (parameter: T) => Promise<R>,
    canExecute?: ReadonlySignal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncAwaitCommand<T, R> {
    return createAsyncAwaitCommand<T, R>(preactReactivity, execute, canExecute, loadingRef);
}
