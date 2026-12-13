/**
 * Per-element settings that shape how a `CommandBinding` resolves parameters and handles events.
 *
 * @public
 */
export interface ICommandBindingOptions {
    // #region Properties

    /**
     * A fixed parameter that overrides whatever the event carries; `null` and `undefined` fall through
     * to the event.
     *
     * @public
     * @readonly
     */
    readonly parameter?: unknown;

    /**
     * Derives the command parameter from the event when no fixed parameter is set.
     *
     * @public
     * @readonly
     */
    readonly parameterFromEvent?: ((event: unknown) => unknown) | undefined;

    /**
     * Whether the default browser behavior of the event is prevented. Defaults to `true`.
     *
     * @public
     * @readonly
     */
    readonly preventDefault?: boolean | undefined;

    /**
     * Whether the event stops propagating. Defaults to `true`.
     *
     * @public
     * @readonly
     */
    readonly stopPropagation?: boolean | undefined;

    /**
     * The element's own disabled state; the host is disabled while it is `true` or the `click` command
     * cannot execute.
     *
     * @public
     * @readonly
     */
    readonly disabled?: boolean | null | undefined;

    // #endregion
}
