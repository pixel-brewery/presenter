# Type Alias: AsyncCommand\<T\>

> **AsyncCommand**\<`T`\> = [`Command`](Command.md)\<`T`\> & `object`

A fire-and-forget asynchronous [Command](Command.md): the handler starts synchronously, the command stays
non-executable while the returned promise is pending and rejections are consumed silently.

## Type Parameters

### T

`T` = `unknown`

The parameter type passed to [Command.execute](Command.md#execute).

## Type Declaration

### isExecuting

> `readonly` **isExecuting**: [`ReadonlySignal`](ReadonlySignal.md)\<`boolean`\>

Indicates whether the asynchronous handler is currently running.

## Remarks

Use [AsyncAwaitCommand](AsyncAwaitCommand.md) when the view needs the result or the error of the last execution.
