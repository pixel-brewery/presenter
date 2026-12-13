// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { HydrationOperation } from '../HydrationOperation.js';

// #endregion

/**
 * Contract of the Hydratable presenter behavior: the one-time load that has to finish before the
 * View can show anything, kept apart from the ongoing loading state.
 *
 * @public
 */
export interface IHydratable {
    // #region Properties

    /**
     * Whether the presenter is still loading the data required for its initial presentation.
     *
     * @public
     */
    readonly isHydrating: ReadonlySignal<boolean>;

    // #endregion

    // #region Methods

    /**
     * Creates the initial hydration operation. Override in presenters that need asynchronous
     * initial data.
     *
     * @remarks
     * Public because TypeScript mixins cannot declare protected extension points. It is a subclass
     * extension point — do not call it from a template.
     *
     * @returns The hydration operation, or `undefined` when no initial data is required.
     *
     * @public
     */
    onHydrate(): HydrationOperation;

    /**
     * Handles a hydration error the operation did not handle itself. Override when the presenter
     * has domain-specific recovery; the default rethrows.
     *
     * @param error - The unhandled hydration error.
     *
     * @public
     */
    onHydrationError(error: unknown): void;

    // #endregion
}
