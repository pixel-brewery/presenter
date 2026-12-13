# Type Alias: ReadonlySignal\<T\>

> **ReadonlySignal**\<`T`\> = [`IReactiveTypes`](../interfaces/IReactiveTypes.md) *extends* `object` ? `TKind` & `object`\[`"readonlySignal"`\] : [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`T`\>

The read-only signal type of the active adapter.

## Type Parameters

### T

`T`

The value type.

## Remarks

Resolves to the adapter type registered in `IReactiveTypes` or to [IReadonlySignal](../interfaces/IReadonlySignal.md).
