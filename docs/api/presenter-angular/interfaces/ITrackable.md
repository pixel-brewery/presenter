# Interface: ITrackable

Commands and gates of a presenter whose model has undo and redo history.

## Properties

### canRedo

> `readonly` **canRedo**: `ReadonlySignal`\<`boolean`\>

Whether an undone model value can be restored.

***

### canUndo

> `readonly` **canUndo**: `ReadonlySignal`\<`boolean`\>

Whether an earlier recorded model value can be restored.

***

### redoCommand

> `readonly` **redoCommand**: [`Command`](../type-aliases/Command.md)\<`void`\>

Command that restores the next value after an undo.

***

### undoCommand

> `readonly` **undoCommand**: [`Command`](../type-aliases/Command.md)\<`void`\>

Command that restores the preceding recorded model value.
