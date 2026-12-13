# Function: createUndoRedo()

> **createUndoRedo**\<`TModel`\>(`reactivity`, `host`, `initialValue`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

Creates a tracked model on an explicit reactivity and connects its history to the presenter's
undo and redo commands and gates.

## Type Parameters

### TModel

`TModel`

The model value retained in history.

## Parameters

### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the history and commands.

### host

[`ITrackable`](../interfaces/ITrackable.md)

The presenter to configure.

### initialValue

`TModel` \| [`IWritableSignal`](../interfaces/IWritableSignal.md)\<`TModel`\>

The initial model value, or an existing writable signal to track.

### options?

[`TrackableSignalOptions`](../type-aliases/TrackableSignalOptions.md)\<`TModel`\>

Optional history capacity and recording filters.

## Returns

[`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

The tracked model owned by the presenter.

## Remarks

Adapters expose this as `withUndoRedo(host, initialValue, options)`. Call it once from the concrete
presenter's constructor, before reading its Trackable members.
