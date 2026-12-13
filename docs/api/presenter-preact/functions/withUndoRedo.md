# Function: withUndoRedo()

> **withUndoRedo**\<`TModel`\>(`host`, `initialValue`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

Creates a tracked model and connects its history to the undo and redo commands of a
[Trackable](Trackable.md) presenter.

## Type Parameters

### TModel

`TModel`

The model value retained in history.

## Parameters

### host

[`ITrackable`](../interfaces/ITrackable.md)

The Trackable presenter to configure.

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

Call it once from the concrete presenter's constructor, before reading its Trackable members.

## Example

```typescript
class NoteViewPresenter extends Trackable(ViewPresenter) {
    private readonly _note = withUndoRedo(this, '');
}
```
