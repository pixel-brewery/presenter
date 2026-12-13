# Function: command()

> **command**\<`T`\>(`execute`, `canExecute?`): [`Command`](../type-aliases/Command.md)\<`T`\>

Creates a synchronous [Command](../type-aliases/Command.md) on Angular signals.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### execute

(`parameter`) => `void`

The handler invoked synchronously by [Command.execute](../type-aliases/Command.md#execute).

### canExecute?

`Signal`\<`boolean`\>

Optional gate signal; the command is always executable without it.

## Returns

[`Command`](../type-aliases/Command.md)\<`T`\>

A new command.
