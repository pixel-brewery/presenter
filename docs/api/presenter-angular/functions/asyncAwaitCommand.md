# Function: asyncAwaitCommand()

> **asyncAwaitCommand**\<`T`, `R`\>(`execute`, `canExecute?`, `loadingRef?`): [`AsyncAwaitCommand`](../type-aliases/AsyncAwaitCommand.md)\<`T`, `R`\>

Creates a result-capturing [AsyncAwaitCommand](../type-aliases/AsyncAwaitCommand.md) on Angular signals.

## Type Parameters

### T

`T` = `void`

The parameter type of the command.

### R

`R` = `unknown`

The result type of the handler.

## Parameters

### execute

(`parameter`) => `Promise`\<`R`\>

The asynchronous handler returning the result; it starts synchronously inside [Command.execute](../type-aliases/Command.md#execute).

### canExecute?

`Signal`\<`boolean`\>

Optional gate signal; the command is additionally blocked while executing.

### loadingRef?

[`LoadingRefSource`](../type-aliases/LoadingRefSource.md)

Optional [LoadingRefSource](../type-aliases/LoadingRefSource.md) entered for the duration of the handler.

## Returns

[`AsyncAwaitCommand`](../type-aliases/AsyncAwaitCommand.md)\<`T`, `R`\>

A new result-capturing asynchronous command.
