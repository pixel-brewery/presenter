# Interface: ICloseable

Contract of the Closeable presenter behavior: the command a View binds to its dismiss affordance,
together with the gate that decides whether dismissing is currently allowed.

## Properties

### canClose

> `readonly` **canClose**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether [ICloseable.closeCommand](#closecommand) can currently execute.

***

### closeCommand

> `readonly` **closeCommand**: [`Command`](../type-aliases/Command.md)\<`void`\>

Command that closes the presenter, for example dismissing a drawer or a dialog.

## Methods

### onExecuteClose()

> **onExecuteClose**(): `void`

Runs when the close command executes. Override to perform the actual close.

#### Returns

`void`

#### Remarks

Public because TypeScript mixins cannot declare protected extension points. It is a subclass
extension point — do not call it from a template.

***

### setCanExecuteClose()

> **setCanExecuteClose**(`value`): `void`

Enables or disables closing.

#### Parameters

##### value

`boolean`

`true` to allow closing, `false` to block it.

#### Returns

`void`
