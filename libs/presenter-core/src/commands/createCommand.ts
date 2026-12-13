// #region Imports

import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { Command } from './Command.js';

// #endregion

/**
 * Synchronous command implementation behind {@link createCommand}.
 *
 * @internal
 */
class CommandImpl<T> implements Command<T> {
    // #region Fields

    private readonly _execute: (parameter: T) => void;
    private readonly _canExecute: ReadonlySignal<boolean>;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `CommandImpl` class.
     *
     * @public
     * @param reactivity - The reactivity that owns the gate signal.
     * @param execute - The handler invoked on execution.
     * @param canExecute - Optional gate signal; the command is always executable without it.
     */
    public constructor(
        reactivity: IReactivity,
        execute: (parameter: T) => void,
        canExecute?: ReadonlySignal<boolean>,
    ) {
        this._execute = execute;
        this._canExecute = reactivity.computed(() => canExecute?.() ?? true);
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

    // #endregion

    // #region Methods

    /**
     * Executes the handler synchronously when the gate allows it.
     *
     * @public
     * @param parameter - The parameter handed to the handler.
     */
    public execute(parameter: T): void {
        if (this._canExecute()) {
            this._execute(parameter);
        }
    }

    // #endregion
}

/**
 * Creates a synchronous {@link Command} on an explicit reactivity.
 *
 * @remarks
 * Adapters expose this as `command(execute, canExecute)` bound to their native reactivity.
 *
 * @public
 * @typeParam T - The parameter type of the command.
 * @param reactivity - The reactivity that owns the command's gate.
 * @param execute - The handler invoked by {@link Command.execute}.
 * @param canExecute - Optional signal gating execution; defaults to always executable.
 * @returns A new command.
 */
export function createCommand<T = unknown>(
    reactivity: IReactivity,
    execute: (parameter: T) => void,
    canExecute?: ReadonlySignal<boolean>,
): Command<T> {
    return new CommandImpl<T>(reactivity, execute, canExecute);
}
