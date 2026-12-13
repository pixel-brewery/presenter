/**
 * Framework-neutral read contract of a signal: calling it returns the current value and registers a
 * dependency in the reactive context of the adapter that created it.
 *
 * @remarks
 * This is the default shape of {@link ReadonlySignal}. An adapter whose native signals carry a richer
 * type registers it through `IReactiveTypes`.
 *
 * @public
 * @typeParam T - The value type.
 */
export interface IReadonlySignal<T> {
    // #region Methods

    /**
     * Reads the current value.
     *
     * @public
     * @returns The current value.
     */
    (): T;

    // #endregion
}
