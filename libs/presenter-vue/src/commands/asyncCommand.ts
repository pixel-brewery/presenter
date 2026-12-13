// #region Imports

import {
    createAsyncCommand,
    type AsyncCommand,
    type LoadingRefSource,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Creates an {@link AsyncCommand} whose execution state is Vue-reactive.
 *
 * @remarks
 * The command cannot execute while a previous execution is still running. A presenter passes its
 * protected `this.loadingRef` so the execution feeds its `isLoading` signal.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param execute - The asynchronous handler.
 * @param canExecute - Optional signal gating execution in addition to the not-executing gate.
 * @param loadingRef - Optional loading reference, or a presenter exposing one, entered while running.
 * @returns A new asynchronous command.
 *
 * @example
 * ```typescript
 * public readonly saveCommand = asyncCommand(() => this.save(), this.canSave, this.loadingRef);
 * ```
 */
export function asyncCommand<T = unknown>(
    execute: (parameter: T) => Promise<void>,
    canExecute?: ReadonlySignal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncCommand<T> {
    return createAsyncCommand<T>(vueReactivity, execute, canExecute, loadingRef);
}
