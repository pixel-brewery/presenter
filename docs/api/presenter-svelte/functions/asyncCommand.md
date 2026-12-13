# Function: asyncCommand()

> **asyncCommand**\<`T`\>(`execute`, `canExecute?`, `loadingRef?`): [`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

Creates an [AsyncCommand](../type-aliases/AsyncCommand.md) whose gate and execution state are tracked by Svelte.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### execute

(`parameter`) => `Promise`\<`void`\>

The asynchronous handler.

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional signal gating execution in addition to the not-executing gate.

### loadingRef?

[`LoadingRefSource`](../type-aliases/LoadingRefSource.md)

Optional loading reference, or a presenter exposing one, entered while running.

## Returns

[`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

A new asynchronous command.

## Remarks

The command cannot execute again while its handler runs. A rejection is consumed; use
[asyncAwaitCommand](asyncAwaitCommand.md) to observe the outcome.
