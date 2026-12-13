/**
 * One identity-bearing resource currently offered by an active view.
 *
 * @public
 */
export interface IViewMentionOption {
    // #region Properties

    /**
     * Application-owned resource type used to resolve a mention.
     *
     * @public
     */
    readonly resourceType: string;

    /**
     * Stable identifier of the resource within its type.
     *
     * @public
     */
    readonly resourceId: string;

    /**
     * Display label used for filtering mention suggestions.
     *
     * @public
     */
    readonly label: string;

    /**
     * Icon name chosen by the resource owner.
     *
     * @public
     */
    readonly icon: string;

    /**
     * Localization key describing the resource.
     *
     * @public
     */
    readonly descriptionKey: string;

    // #endregion
}
