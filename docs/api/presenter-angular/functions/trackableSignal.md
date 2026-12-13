# Function: trackableSignal()

> **trackableSignal**\<`T`\>(`source`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

Tracks writes to an existing signal or a new signal created from an initial value.

## Type Parameters

### T

`T`

The signal value type.

## Parameters

### source

`T` \| `WritableSignal`\<`T`\>

The writable signal to wrap or its initial value.

### options?

[`TrackableSignalOptions`](../type-aliases/TrackableSignalOptions.md)\<`T`\>

History capacity and optional recording filter.

## Returns

[`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

The signal and its reactive history controls.

## Remarks

An existing writable signal keeps its identity. Its own `set()` and `update()` methods are
replaced with non-enumerable tracking methods; Angular's signal prototype is unchanged.
Undo and redo restore snapshots without recording another write. After `clear()`, the next
write starts a new history from the then-current value.
