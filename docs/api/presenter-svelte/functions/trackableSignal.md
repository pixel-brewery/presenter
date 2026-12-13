# Function: trackableSignal()

> **trackableSignal**\<`T`\>(`source`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

Tracks writes to an existing signal or to a new signal created from an initial value.

## Type Parameters

### T

`T`

The signal value type.

## Parameters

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

An existing writable signal keeps its identity; its own `set()` and `update()` are replaced with
recording methods. The history, `canUndo` and `canRedo` are tracked by Svelte.
