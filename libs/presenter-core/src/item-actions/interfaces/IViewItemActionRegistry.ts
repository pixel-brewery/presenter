// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { IViewItemAction } from './IViewItemAction.js';

// #endregion

/**
 * Resolves the contextual item actions contributed by enabled features.
 *
 * @public
 */
export interface IViewItemActionRegistry {
    // #region Properties

    /**
     * Available actions in deterministic menu order.
     *
     * @public
     * @readonly
     */
    readonly available: ReadonlySignal<ReadonlyArray<IViewItemAction>>;

    // #endregion

    // #region Methods

    /**
     * Finds one registered action by its feature-owned identity.
     *
     * @public
     * @param id - Stable action identifier.
     * @returns The registered action, if present.
     */
    resolve(id: string): IViewItemAction | undefined;

    // #endregion
}
