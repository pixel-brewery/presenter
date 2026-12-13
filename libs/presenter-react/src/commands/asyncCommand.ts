// #region Imports

import {
    createAsyncCommand,
    type AsyncCommand,
    type LoadingRefSource,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Creates a fire-and-forget {@link AsyncCommand} whose state lives in Preact signals.
 *
 * @remarks
 * The command cannot execute while its promise is pending and consumes rejections. Pass the presenter
 * (or its `loadingRef`) as `loadingRef` so the execution feeds the presenter's `isLoading`.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The asynchronous handler; a rejection is consumed.
 * @param canExecute - Optional signal gating execution in addition to the not-executing gate.
 * @param loadingRef - Optional loading reference, or a presenter exposing one, entered while running.
 * @returns A new asynchronous command.
 */
export function asyncCommand<T = unknown>(
    execute: (parameter: T) => Promise<void>,
    canExecute?: ReadonlySignal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncCommand<T> {
    return createAsyncCommand<T>(preactReactivity, execute, canExecute, loadingRef);
}
