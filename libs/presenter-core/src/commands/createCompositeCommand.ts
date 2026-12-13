// #region Imports

import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import type { Command } from './Command.js';
import type { CompositeCommand } from './CompositeCommand.js';

// #endregion

/**
 * Composite command implementation behind {@link createCompositeCommand}. The queue is an immutable
 * array held in a signal, so every mutation replaces the array and the derived signals re-evaluate.
 *
 * @internal
 */
class CompositeCommandImpl<T> implements CompositeCommand<T> {
    // #region Fields

    private readonly _children: WritableSignal<ReadonlyArray<Command<T>>>;
    private readonly _canExecute: ReadonlySignal<boolean>;
    private readonly _count: ReadonlySignal<number>;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `CompositeCommandImpl` class.
     *
     * @public
     * @param reactivity - The reactivity that owns the queue state.
     * @param canExecute - Optional external gate combined with the children's gates.
     */
    public constructor(reactivity: IReactivity, canExecute?: ReadonlySignal<boolean>) {
        this._children = reactivity.signal<ReadonlyArray<Command<T>>>([]);
        this._count = reactivity.computed(() => this._children().length);
        this._canExecute = reactivity.computed(() => {
            const children = this._children();

            if (children.length === 0 || !(canExecute?.() ?? true)) {
                return false;
            }

            return children.every((child) => child.canExecute());
        });
    }

    // #endregion

    // #region Properties

    /**
     * Indicates whether the composite can currently be executed.
     *
     * @public
     * @readonly
     */
    public get canExecute(): ReadonlySignal<boolean> {
        return this._canExecute;
    }

    /**
     * The number of registered child commands.
     *
     * @public
     * @readonly
     */
    public get count(): ReadonlySignal<number> {
        return this._count;
    }

    // #endregion

    // #region Methods

    /**
     * Executes every executable child in registration order when the composite gate allows it.
     *
     * @public
     * @param parameter - The parameter handed to every child.
     */
    public execute(parameter: T): void {
        if (!this._canExecute()) {
            return;
        }

        for (const child of this._children()) {
            if (child.canExecute()) {
                child.execute(parameter);
            }
        }
    }

    /**
     * Appends a child command to the queue.
     *
     * @public
     * @param command - The command to register.
     * @throws Error when the command is `null`/`undefined` or already registered.
     */
    public register(command: Command<T>): void {
        this.ensureCommand(command);

        if (this.has(command)) {
            throw new Error('InvalidOperationException: command is already registered.');
        }

        this._children.update((children) => [...children, command]);
    }

    /**
     * Removes a child command from the queue.
     *
     * @public
     * @param command - The command to unregister.
     * @throws Error when the command is `null`/`undefined` or not registered.
     */
    public unregister(command: Command<T>): void {
        this.ensureCommand(command);

        if (!this.has(command)) {
            throw new Error('InvalidOperationException: command is not registered.');
        }

        this._children.update((children) => children.filter((child) => child !== command));
    }

    /**
     * Returns whether the child command is registered.
     *
     * @public
     * @param command - The command to look up.
     * @returns `true` when the command is part of the queue.
     */
    public has(command: Command<T>): boolean {
        return this._children().includes(command);
    }

    /**
     * Removes every child command.
     *
     * @public
     */
    public clear(): void {
        this._children.set([]);
    }

    /**
     * Rejects a missing command.
     *
     * @param command - The command to check.
     */
    private ensureCommand(command: Command<T>): void {
        if (command === null || command === undefined) {
            throw new Error('ArgumentNullException: command must not be null or undefined.');
        }
    }

    // #endregion
}

/**
 * Creates a {@link CompositeCommand} on an explicit reactivity.
 *
 * @remarks
 * Adapters expose this as `compositeCommand(canExecute)` bound to their native reactivity.
 *
 * @public
 * @typeParam T - The parameter type passed to every child.
 * @param reactivity - The reactivity that owns the queue state.
 * @param canExecute - Optional external gate; the composite additionally requires a non-empty queue whose children can all execute.
 * @returns A new composite command.
 */
export function createCompositeCommand<T = void>(
    reactivity: IReactivity,
    canExecute?: ReadonlySignal<boolean>,
): CompositeCommand<T> {
    return new CompositeCommandImpl<T>(reactivity, canExecute);
}
