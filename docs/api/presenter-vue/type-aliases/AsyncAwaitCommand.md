# Type Alias: AsyncAwaitCommand\<T, R\>

> **AsyncAwaitCommand**\<`T`, `R`\> = [`Command`](Command.md)\<`T`\> & `object`

An asynchronous [Command](Command.md) that captures the outcome of its last execution into the `result`
and `error` signals.

## Type Parameters

### T

`T` = `void`

The parameter type passed to [Command.execute](Command.md#execute).

### R

`R` = `unknown`

The result type returned by the handler.

## Type Declaration

### error

> `readonly` **error**: [`ReadonlySignal`](ReadonlySignal.md)\<`Error` \| `null`\>

The error of the last failed execution; resets to `null` when the next execution succeeds.
Non-`Error` rejections are wrapped in an `Error` whose message is their string form.

### isExecuting

> `readonly` **isExecuting**: [`ReadonlySignal`](ReadonlySignal.md)\<`boolean`\>

Indicates whether the asynchronous handler is currently running.

### result

> `readonly` **result**: [`ReadonlySignal`](ReadonlySignal.md)\<`R` \| `null`\>

The result of the last successful execution; resets to `null` when the next execution fails.

## Remarks

Extends the fire-and-forget [AsyncCommand](AsyncCommand.md) contract: the handler starts synchronously, the
command is blocked while pending, and a rejection lands in `error` instead of being swallowed.
