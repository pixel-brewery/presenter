// #region Imports

import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import type { LoadingRef } from '../refs/LoadingRef.js';
import type { AsyncCommand } from './AsyncCommand.js';
import type { LoadingRefSource } from './LoadingRefSource.js';
import { resolveLoadingRef } from './resolveLoadingRef.js';

// #endregion

/**
 * Asynchronous command implementation behind {@link createAsyncCommand}.
 *
 * @internal
 */
class AsyncCommandImpl<T> implements AsyncCommand<T> {
    // #region Fields

    private readonly _execute: (parameter: T) => Promise<void>;
    private readonly _loadingRef: LoadingRef | undefined;
    private readonly _isExecuting: WritableSignal<boolean>;
    private readonly _canExecute: ReadonlySignal<boolean>;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `AsyncCommandImpl` class.
     *
     * @public
     * @param reactivity - The reactivity that owns the command state.
     * @param execute - The asynchronous handler.
     * @param canExecute - Optional external gate, combined with the not-executing gate.
     * @param loadingRef - Optional loading reference entered for the duration of each execution.
     */
    public constructor(
        reactivity: IReactivity,
        execute: (parameter: T) => Promise<void>,
        canExecute?: ReadonlySignal<boolean>,
        loadingRef?: LoadingRef,
    ) {
        this._execute = execute;
        this._loadingRef = loadingRef;
        this._isExecuting = reactivity.signal(false);
        this._canExecute = reactivity.computed(
            () => (canExecute?.() ?? true) && !this._isExecuting(),
        );
    }

    // #endregion

    // #region Properties

    /**
     * Indicates whether the command can currently be executed.
     *
     * @public
     * @readonly
     */
    public get canExecute(): ReadonlySignal<boolean> {
        return this._canExecute;
    }

    /**
     * Indicates whether the asynchronous handler is currently running.
     *
     * @public
     * @readonly
     */
    public get isExecuting(): ReadonlySignal<boolean> {
        return this._isExecuting.asReadonly();
    }

    // #endregion

    // #region Methods

    /**
     * Starts the handler when the gate allows it; a rejection is consumed.
     *
     * @public
     * @param parameter - The parameter handed to the handler.
     */
    public execute(parameter: T): void {
        if (!this._canExecute()) {
            return;
        }

        this._isExecuting.set(true);
        this._loadingRef?.enter();

        this.start(parameter)
            .catch(() => {
                // Fire-and-forget: rejections are consumed. Use an AsyncAwaitCommand to observe them.
            })
            .finally(() => {
                this._loadingRef?.leave();
                this._isExecuting.set(false);
            });
    }

    /**
     * Invokes the handler and converts a synchronous throw into a rejected promise.
     *
     * @param parameter - The parameter handed to the handler.
     * @returns The handler's promise.
     */
    private start(parameter: T): Promise<void> {
        try {
            return this._execute(parameter);
        } catch (error: unknown) {
            return Promise.reject(error);
        }
    }

    // #endregion
}

/**
 * Creates an {@link AsyncCommand} on an explicit reactivity.
 *
 * @remarks
 * Adapters expose this as `asyncCommand(execute, canExecute, loadingRef)` bound to their native
 * reactivity.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param reactivity - The reactivity that owns the command state.
 * @param execute - The asynchronous handler; a rejection is consumed.
 * @param canExecute - Optional signal gating execution in addition to the not-executing gate.
 * @param loadingRef - Optional loading reference, or a presenter exposing one, entered while running.
 * @returns A new asynchronous command.
 */
export function createAsyncCommand<T = unknown>(
    reactivity: IReactivity,
    execute: (parameter: T) => Promise<void>,
    canExecute?: ReadonlySignal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncCommand<T> {
    return new AsyncCommandImpl<T>(reactivity, execute, canExecute, resolveLoadingRef(loadingRef));
}
