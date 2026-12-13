/**
 * Module augmentation point through which an adapter maps the portable signal aliases to its native
 * signal types.
 *
 * @remarks
 * Without an augmentation {@link ReadonlySignal} and {@link WritableSignal} resolve to the callable
 * {@link IReadonlySignal} and {@link IWritableSignal} contracts. The Angular adapter declares
 * `signalKind` so that every portable contract exposes Angular's `Signal` and `WritableSignal` types,
 * which keeps presenter getters assignable to Angular APIs. Only one adapter may augment this
 * interface in a TypeScript program.
 *
 * @public
 */
export interface IReactiveTypes {}
