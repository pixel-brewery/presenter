# Function: trackableSignal()

> **trackableSignal**\<`T`\>(`source`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

Creates a Vue-reactive signal that records its writes in an undo and redo history.

## Type Parameters

### T

`T`

The signal value type.

## Parameters

### source

`T` \| [`IWritableSignal`](../interfaces/IWritableSignal.md)\<`T`\>

The initial value, or an existing writable signal of this adapter to track.

### options?

[`TrackableSignalOptions`](../type-aliases/TrackableSignalOptions.md)\<`T`\>

Optional history capacity and recording filters.

## Returns

[`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`T`\>

The trackable signal.
