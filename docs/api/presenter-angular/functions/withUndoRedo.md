# Function: withUndoRedo()

> **withUndoRedo**\<`TModel`\>(`host`, `initialValue`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

Creates a tracked model and connects its history to the presenter's commands and gates.

## Type Parameters

### TModel

`TModel`

The model value retained in history.

## Parameters

### host

[`ITrackable`](../interfaces/ITrackable.md)

The presenter to configure.

### initialValue

`TModel` \| `WritableSignal`\<`TModel`\>

The initial model value, or an existing writable signal to track.

### options?

[`TrackableSignalOptions`](../type-aliases/TrackableSignalOptions.md)\<`TModel`\>

Optional history capacity and recording filters.

## Returns

[`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

The tracked model owned by the presenter.

## Remarks

Call once from the concrete presenter's constructor, before reading its Trackable members.
