// #region Imports

import {
    createAsyncAwaitCommand,
    type AsyncAwaitCommand,
    type LoadingRefSource,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';

// #endregion

/**
 * Creates an {@link AsyncAwaitCommand} that records its result and error in Svelte-tracked signals.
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
    return createAsyncAwaitCommand<T, R>(svelteReactivity, execute, canExecute, loadingRef);
}
