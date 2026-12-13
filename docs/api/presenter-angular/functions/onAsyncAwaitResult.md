# Function: onAsyncAwaitResult()

> **onAsyncAwaitResult**\<`R`\>(`command`, `handler`, `options?`): `EffectRef`

Invokes `handler` whenever `command` produces a new non-`null` result.

## Type Parameters

### R

`R`

The result type of the command.

## Parameters

### command

[`AsyncAwaitCommand`](../type-aliases/AsyncAwaitCommand.md)\<`unknown`, `R`\>

The command whose results are observed.

### handler

(`result`) => `void`

Invoked with every new result.

### options?

`Pick`\<`CreateEffectOptions`, `"injector"`\>

Optional effect options; pass `injector` to call this outside an injection context.

## Returns

`EffectRef`

The effect reference controlling the observation.

## Remarks

Creates an Angular `effect`, so it must be called inside an injection context (a constructor or a
provider factory) unless `options.injector` is supplied. The handler runs untracked; the returned
`EffectRef` stops the observation. Results that are strictly equal to the previous one are not
re-reported, because the underlying signal does not notify for equal values.
