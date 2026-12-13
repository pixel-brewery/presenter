// #region Imports

import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { Command } from './Command.js';

// #endregion

/**
 * A {@link Command} that owns an ordered queue of child commands and executes them sequentially in
 * FIFO order with the same parameter.
 *
 * @remarks
 * The composite is executable only when the queue is non-empty, the optional external gate is `true`
 * and every child can execute. Registration is reference-based: a child may be registered once.
 *
 * @public
 * @typeParam T - The parameter type passed to every child.
 */
export type CompositeCommand<T = void> = Command<T> & {
    // #region Properties

    /**
     * The number of registered child commands.
     */
    readonly count: ReadonlySignal<number>;

    // #endregion

    // #region Methods

    /**
     * Appends a child command to the queue.
     *
     * @param command - The command to register.
     * @throws Error when the command is `null`/`undefined` or already registered.
     */
    register(command: Command<T>): void;

    /**
     * Removes a child command from the queue.
     *
     * @param command - The command to unregister.
     * @throws Error when the command is `null`/`undefined` or not registered.
     */
    unregister(command: Command<T>): void;

    /**
     * Returns whether the child command is registered.
     *
     * @param command - The command to look up.
     * @returns `true` when the command is part of the queue.
     */
    has(command: Command<T>): boolean;

    /**
     * Removes every child command.
     */
    clear(): void;

    // #endregion
};
