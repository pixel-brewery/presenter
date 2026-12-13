# Type Alias: WritableSignal\<T\>

> **WritableSignal**\<`T`\> = `IReactiveTypes` *extends* `object` ? `TKind` & `object`\[`"writableSignal"`\] : [`IWritableSignal`](../interfaces/IWritableSignal.md)\<`T`\>

The writable signal type of the active adapter.

## Type Parameters

### T

`T`

The value type.

## Remarks

Resolves to the adapter type registered in `IReactiveTypes` or to [IWritableSignal](../interfaces/IWritableSignal.md).
