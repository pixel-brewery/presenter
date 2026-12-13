/**
 * Type-level description of an adapter's native signal types.
 *
 * @remarks
 * TypeScript has no higher-kinded types, so an adapter describes its signal types with the
 * polymorphic `this['value']` and registers the description through `IReactiveTypes`. Example:
 * `readonlySignal: Signal<this['value']>`.
 *
 * @public
 */
export interface ISignalKind {
    // #region Properties

    /**
     * Placeholder for the value type the portable signal aliases apply.
     *
     * @public
     * @readonly
     */
    readonly value: unknown;

    /**
     * The adapter's read-only signal type for `this['value']`.
     *
     * @public
     * @readonly
     */
    readonly readonlySignal: unknown;

    /**
     * The adapter's writable signal type for `this['value']`.
     *
     * @public
     * @readonly
     */
    readonly writableSignal: unknown;

    // #endregion
}
