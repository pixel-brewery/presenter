/**
 * Zero-based page index as paginators report it.
 *
 * @internal
 */
export interface IPageIndexLike {
    // #region Properties

    /**
     * The zero-based index of the requested page.
     *
     * @internal
     * @readonly
     */
    readonly pageIndex: number;

    // #endregion
}
