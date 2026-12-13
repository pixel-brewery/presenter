# Type Alias: Command\<T\>

> **Command**\<`T`\> = `object`

A WPF-style command: a reactive `canExecute` gate paired with a synchronous `execute`.

## Remarks

`execute` invokes the handler synchronously in the caller's turn, so parameters that are only valid
during the triggering event (a `FileList`, a `DataTransfer`) are captured before the browser recycles
them.

## Type Parameters

### T

`T` = `void`

The parameter type passed to [Command.execute](#execute).

## Properties

### canExecute

> `readonly` **canExecute**: [`ReadonlySignal`](ReadonlySignal.md)\<`boolean`\>

Indicates whether the command can currently be executed.

## Methods

### execute()

> **execute**(`parameter`): `void`

Executes the command when [Command.canExecute](#canexecute) is `true`; otherwise does nothing.

#### Parameters

##### parameter

`T`

The parameter handed to the handler.

#### Returns

`void`
