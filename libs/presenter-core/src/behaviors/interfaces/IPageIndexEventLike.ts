// #region Imports

import type { IPageIndexLike } from './IPageIndexLike.js';

// #endregion

/**
 * Custom event carrying a zero-based page index in its `detail`, the shape web-component
 * paginators dispatch.
 *
 * @internal
 */
export interface IPageIndexEventLike {
    // #region Properties

    /**
     * The event payload with the requested page index.
     *
     * @internal
     * @readonly
     */
    readonly detail: IPageIndexLike;

    // #endregion
}
