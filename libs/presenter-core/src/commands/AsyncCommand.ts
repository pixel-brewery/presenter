// #region Imports

import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { Command } from './Command.js';

// #endregion

/**
 * A fire-and-forget asynchronous {@link Command}: the handler starts synchronously, the command stays
 * non-executable while the returned promise is pending and rejections are consumed silently.
 *
 * @remarks
 * Use {@link AsyncAwaitCommand} when the view needs the result or the error of the last execution.
 *
 * @public
 * @typeParam T - The parameter type passed to {@link Command.execute}.
 */
export type AsyncCommand<T = unknown> = Command<T> & {
    // #region Properties

    /**
     * Indicates whether the asynchronous handler is currently running.
     */
    readonly isExecuting: ReadonlySignal<boolean>;

    // #endregion
};
