# Function: createTrackableSignal()

> **createTrackableSignal**\<`T`\>(`reactivity`, `source`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

Tracks writes to an existing signal or a new signal created from an initial value.

## Type Parameters

### T

`T`

The signal value type.

## Parameters

### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the history state.

### source

`T` \| [`IWritableSignal`](../interfaces/IWritableSignal.md)\<`T`\>

The writable signal to wrap or its initial value.

### options?

[`TrackableSignalOptions`](../type-aliases/TrackableSignalOptions.md)\<`T`\>

History capacity (default `100`, at least `1`) and optional recording filter.

## Returns

[`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

The signal and its reactive history controls.

## Remarks

Adapters expose this as `trackableSignal(source, options)`. An existing writable signal keeps its
identity. Its own `set()` and `update()` methods are replaced with non-enumerable tracking methods;
the adapter's signal prototype is unchanged. Undo and redo restore snapshots without recording
another write. After `clear()`, the next write starts a new history from the then-current value.
