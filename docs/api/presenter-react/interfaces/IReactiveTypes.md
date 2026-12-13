# Interface: IReactiveTypes

Module augmentation point through which an adapter maps the portable signal aliases to its native
signal types.

## Remarks

Without an augmentation [ReadonlySignal](../type-aliases/ReadonlySignal.md) and [WritableSignal](../type-aliases/WritableSignal.md) resolve to the callable
[IReadonlySignal](IReadonlySignal.md) and [IWritableSignal](IWritableSignal.md) contracts. The Angular adapter declares
`signalKind` so that every portable contract exposes Angular's `Signal` and `WritableSignal` types,
which keeps presenter getters assignable to Angular APIs. Only one adapter may augment this
interface in a TypeScript program.
