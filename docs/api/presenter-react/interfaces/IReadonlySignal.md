# Interface: IReadonlySignal()\<T\>

Framework-neutral read contract of a signal: calling it returns the current value and registers a
dependency in the reactive context of the adapter that created it.

## Remarks

This is the default shape of [ReadonlySignal](../type-aliases/ReadonlySignal.md). An adapter whose native signals carry a richer
type registers it through `IReactiveTypes`.

## Extended by

- [`IWritableSignal`](IWritableSignal.md)

## Type Parameters

### T

`T`

The value type.

> **IReadonlySignal**(): `T`

Reads the current value.

## Returns

`T`

The current value.
