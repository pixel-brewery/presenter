/**
 * Identifies the current view item and its selected contextual action.
 *
 * @public
 */
export interface IViewItemActionSelection {
    // #region Properties

    /**
     * Identifier of the view item, matched against `IViewMentionOption.resourceId`.
     *
     * @public
     * @readonly
     */
    readonly resourceId: string;

    /**
     * Identifier of the selected action.
     *
     * @public
     * @readonly
     */
    readonly actionId: string;

    /**
     * Identifier of the selected choice, required for actions that offer choices.
     *
     * @public
     * @readonly
     */
    readonly choiceId?: string;

    // #endregion
}
