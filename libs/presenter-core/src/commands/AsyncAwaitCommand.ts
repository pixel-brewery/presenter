// #region Imports

import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { Command } from './Command.js';

// #endregion

/**
 * An asynchronous {@link Command} that captures the outcome of its last execution into the `result`
 * and `error` signals.
 *
 * @remarks
 * Extends the fire-and-forget {@link AsyncCommand} contract: the handler starts synchronously, the
 * command is blocked while pending, and a rejection lands in `error` instead of being swallowed.
 *
 * @public
 * @typeParam T - The parameter type passed to {@link Command.execute}.
 * @typeParam R - The result type returned by the handler.
 */
export type AsyncAwaitCommand<T = void, R = unknown> = Command<T> & {
    // #region Properties

    /**
     * Indicates whether the asynchronous handler is currently running.
     */
    readonly isExecuting: ReadonlySignal<boolean>;

    /**
     * The result of the last successful execution; resets to `null` when the next execution fails.
     */
    readonly result: ReadonlySignal<R | null>;

    /**
     * The error of the last failed execution; resets to `null` when the next execution succeeds.
     * Non-`Error` rejections are wrapped in an `Error` whose message is their string form.
     */
    readonly error: ReadonlySignal<Error | null>;

    // #endregion
};
