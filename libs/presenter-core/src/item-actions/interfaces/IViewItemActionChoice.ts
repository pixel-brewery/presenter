/**
 * One dynamically supplied choice of a contextual item action.
 *
 * @public
 */
export interface IViewItemActionChoice {
    // #region Properties

    /**
     * Identifier of the choice, unique within its action.
     *
     * @public
     * @readonly
     */
    readonly id: string;

    /**
     * Literal label; takes precedence over `labelKey`.
     *
     * @public
     * @readonly
     */
    readonly label?: string;

    /**
     * Translation key of the label.
     *
     * @public
     * @readonly
     */
    readonly labelKey?: string;

    /**
     * Translation key of a longer description.
     *
     * @public
     * @readonly
     */
    readonly descriptionKey?: string;

    /**
     * Name of the icon shown with the choice.
     *
     * @public
     * @readonly
     */
    readonly iconName?: string;

    /**
     * Whether the choice is shown but cannot be executed.
     *
     * @public
     * @readonly
     */
    readonly disabled?: boolean;

    /**
     * Whether a divider follows the choice.
     *
     * @public
     * @readonly
     */
    readonly dividerAfter?: boolean;

    /**
     * Suffix the host application appends to its test identifier of the choice.
     *
     * @public
     * @readonly
     */
    readonly testIdSuffix?: string;

    // #endregion
}
