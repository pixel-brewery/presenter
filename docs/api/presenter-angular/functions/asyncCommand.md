# Function: asyncCommand()

> **asyncCommand**\<`T`\>(`execute`, `canExecute?`, `loadingRef?`): [`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

Creates a fire-and-forget [AsyncCommand](../type-aliases/AsyncCommand.md) on Angular signals.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### execute

(`parameter`) => `Promise`\<`void`\>

The asynchronous handler; it starts synchronously inside [Command.execute](../type-aliases/Command.md#execute).

### canExecute?

`Signal`\<`boolean`\>

Optional gate signal; the command is additionally blocked while executing.

### loadingRef?

[`LoadingRefSource`](../type-aliases/LoadingRefSource.md)

Optional [LoadingRefSource](../type-aliases/LoadingRefSource.md) entered for the duration of the handler.

## Returns

[`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

A new asynchronous command.
