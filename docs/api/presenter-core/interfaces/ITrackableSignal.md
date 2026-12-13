# Interface: ITrackableSignal\<T\>

A writable signal with a bounded history and undo/redo operations.

## Type Parameters

### T

`T`

The signal value type.

## Properties

### canRedo

> `readonly` **canRedo**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether an undone snapshot can be restored.

***

### canUndo

> `readonly` **canUndo**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether a previous snapshot can be restored.

***

### history

> `readonly` **history**: [`IReadonlySignal`](IReadonlySignal.md)\<[`ITrackableSignalRecord`](ITrackableSignalRecord.md)\<`T`\>[]\>

Recorded snapshots from oldest to newest, including the current history position.

***

### value

> `readonly` **value**: [`IWritableSignal`](IWritableSignal.md)\<`T`\>

The underlying writable signal; its `set()` and `update()` methods record changes.

## Methods

### clear()

> **clear**(): `void`

Discards all snapshots without changing the signal value.

#### Returns

`void`

***

### redo()

> **redo**(): `void`

Restores the next undone value when one exists.

#### Returns

`void`

***

### reset()

> **reset**(): `void`

Retains only the latest recorded value and discards the redo history.

#### Returns

`void`

***

### undo()

> **undo**(): `void`

Restores the preceding recorded value when one exists.

#### Returns

`void`
