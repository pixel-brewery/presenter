// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { LockRef } from '../../refs/LockRef.js';

// #endregion

/**
 * Contract of the Lockable presenter behavior: a nestable interaction lock the View can bind to
 * while a mutation must not be interrupted.
 *
 * @public
 */
export interface ILockable {
    // #region Properties

    /**
     * Whether at least one explicit interaction lock is held.
     *
     * @public
     */
    readonly isLocked: ReadonlySignal<boolean>;

    /**
     * Whether the View must currently prevent interaction. Covers explicit locks and, when the
     * presenter is also composed with `Hydratable`, the initial hydration phase.
     *
     * @public
     */
    readonly isInteractionLocked: ReadonlySignal<boolean>;

    /**
     * Lock reference for commands and manually coordinated operations.
     *
     * @remarks
     * Public because TypeScript mixins cannot declare protected members. It is a subclass
     * integration point — do not bind it from a template.
     *
     * @public
     */
    readonly lockRef: LockRef;

    // #endregion

    // #region Methods

    /**
     * Runs an operation with the interaction lock held and always releases it, including when the
     * operation throws or rejects.
     *
     * @remarks
     * Public because TypeScript mixins cannot declare protected members. It is a subclass
     * integration point — do not call it from a template.
     *
     * @typeParam T - The result of the operation.
     * @param operation - The operation to run while locked.
     * @returns The result of the operation.
     *
     * @public
     */
    runLocked<T>(operation: () => PromiseLike<T> | T): Promise<T>;

    // #endregion
}
