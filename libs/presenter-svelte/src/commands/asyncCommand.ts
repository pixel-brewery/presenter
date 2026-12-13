// #region Imports

import {
    createAsyncCommand,
    type AsyncCommand,
    type LoadingRefSource,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';

// #endregion

/**
 * Creates an {@link AsyncCommand} whose gate and execution state are tracked by Svelte.
 *
 * @remarks
 * The command cannot execute again while its handler runs. A rejection is consumed; use
 * {@link asyncAwaitCommand} to observe the outcome.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The asynchronous handler.
 * @param canExecute - Optional signal gating execution in addition to the not-executing gate.
 * @param loadingRef - Optional loading reference, or a presenter exposing one, entered while running.
 * @returns A new asynchronous command.
 */
export function asyncCommand<T = unknown>(
    execute: (parameter: T) => Promise<void>,
    canExecute?: ReadonlySignal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncCommand<T> {
    return createAsyncCommand<T>(svelteReactivity, execute, canExecute, loadingRef);
}
