# Function: withUndoRedo()

> **withUndoRedo**\<`TModel`\>(`host`, `initialValue`, `options?`): [`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

Creates a tracked model and connects its history to the presenter's undo and redo commands.

## Type Parameters

### TModel

`TModel`

The model value retained in history.

## Parameters

### host

[`ITrackable`](../interfaces/ITrackable.md)

The presenter to configure.

### initialValue

`TModel` \| [`IWritableSignal`](../interfaces/IWritableSignal.md)\<`TModel`\>

The initial model value, or an existing writable signal to track.

### options?

[`TrackableSignalOptions`](../type-aliases/TrackableSignalOptions.md)\<`TModel`\>

Optional history capacity and recording filter.

## Returns

[`ITrackableSignal`](../interfaces/ITrackableSignal.md)\<`TModel`\>

The tracked model owned by the presenter.

## Remarks

Call it once from the constructor of a presenter composed with `Trackable`, before reading its
Trackable members.

## Example

```typescript
class DraftViewPresenter extends Trackable(ViewPresenter) {
    public readonly draft = withUndoRedo(this, { title: '' });
}
```
