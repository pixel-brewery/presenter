// #region Imports

import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import type { LoadingRef } from '../refs/LoadingRef.js';
import type { AsyncAwaitCommand } from './AsyncAwaitCommand.js';
import type { LoadingRefSource } from './LoadingRefSource.js';
import { resolveLoadingRef } from './resolveLoadingRef.js';

// #endregion

/**
 * Asynchronous command implementation behind {@link createAsyncAwaitCommand}.
 *
 * @internal
 */
class AsyncAwaitCommandImpl<T, R> implements AsyncAwaitCommand<T, R> {
    // #region Fields

    private readonly _execute: (parameter: T) => Promise<R>;
    private readonly _loadingRef: LoadingRef | undefined;
    private readonly _result: WritableSignal<R | null>;
    private readonly _error: WritableSignal<Error | null>;
    private readonly _isExecuting: WritableSignal<boolean>;
    private readonly _canExecute: ReadonlySignal<boolean>;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `AsyncAwaitCommandImpl` class.
     *
     * @public
     * @param reactivity - The reactivity that owns the command state.
     * @param execute - The asynchronous handler.
     * @param canExecute - Optional external gate, combined with the not-executing gate.
     * @param loadingRef - Optional loading reference entered for the duration of each execution.
     */
    public constructor(
        reactivity: IReactivity,
        execute: (parameter: T) => Promise<R>,
        canExecute?: ReadonlySignal<boolean>,
        loadingRef?: LoadingRef,
    ) {
        this._execute = execute;
        this._loadingRef = loadingRef;
        this._result = reactivity.signal<R | null>(null);
        this._error = reactivity.signal<Error | null>(null);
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

    /**
     * The result of the last successful execution.
     *
     * @public
     * @readonly
     */
    public get result(): ReadonlySignal<R | null> {
        return this._result.asReadonly();
    }

    /**
     * The error of the last failed execution.
     *
     * @public
     * @readonly
     */
    public get error(): ReadonlySignal<Error | null> {
        return this._error.asReadonly();
    }

    // #endregion

    // #region Methods

    /**
     * Starts the handler when the gate allows it and records its outcome.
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
            .then((result) => {
                this._error.set(null);
                this._result.set(result);
            })
            .catch((error: unknown) => {
                this._result.set(null);
                this._error.set(error instanceof Error ? error : new Error(String(error)));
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
    private start(parameter: T): Promise<R> {
        try {
            return this._execute(parameter);
        } catch (error: unknown) {
            return Promise.reject(error);
        }
    }

    // #endregion
}

/**
 * Creates an {@link AsyncAwaitCommand} on an explicit reactivity.
 *
 * @remarks
 * Adapters expose this as `asyncAwaitCommand(execute, canExecute, loadingRef)` bound to their native
 * reactivity.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @typeParam R - The result type of the handler.
 * @param reactivity - The reactivity that owns the command state.
 * @param execute - The asynchronous handler whose outcome is recorded.
 * @param canExecute - Optional signal gating execution in addition to the not-executing gate.
 * @param loadingRef - Optional loading reference, or a presenter exposing one, entered while running.
 * @returns A new asynchronous command that records its result and error.
 */
export function createAsyncAwaitCommand<T = void, R = unknown>(
    reactivity: IReactivity,
    execute: (parameter: T) => Promise<R>,
    canExecute?: ReadonlySignal<boolean>,
    loadingRef?: LoadingRefSource,
): AsyncAwaitCommand<T, R> {
    return new AsyncAwaitCommandImpl<T, R>(
        reactivity,
        execute,
        canExecute,
        resolveLoadingRef(loadingRef),
    );
}
