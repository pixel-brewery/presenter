// #region Imports

import type { IViewMentionOption } from './IViewMentionOption.js';
import type { IViewMentionSource } from './IViewMentionSource.js';

// #endregion

/**
 * Tracks the mention sources of active presenters and selects the one for the current route.
 *
 * @public
 */
export interface IViewMentionRegistry {
    // #region Properties

    /**
     * Key of the most recently registered source matching the current route.
     *
     * @public
     * @readonly
     */
    readonly activeViewKey: string | null;

    // #endregion

    // #region Methods

    /**
     * Registers a source until its presenter releases it.
     *
     * @public
     * @param source - The presenter-owned source to register.
     * @returns A callback that releases the registration.
     */
    register(source: IViewMentionSource): () => void;

    /**
     * Returns up to fifty current items whose labels contain the query, ignoring case.
     *
     * @public
     * @param query - The label fragment to match.
     * @returns Matching resources from the source selected for the current route.
     */
    items(query: string): ReadonlyArray<IViewMentionOption>;

    // #endregion
}
