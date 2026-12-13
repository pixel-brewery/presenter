# Function: asyncCommand()

> **asyncCommand**\<`T`\>(`execute`, `canExecute?`, `loadingRef?`): [`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

Creates a fire-and-forget [AsyncCommand](../type-aliases/AsyncCommand.md) whose state lives in Preact signals.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### execute

(`parameter`) => `Promise`\<`void`\>

The asynchronous handler; a rejection is consumed.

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

The command cannot execute while its promise is pending and consumes rejections. Pass the presenter
(or its `loadingRef`) as `loadingRef` so the execution feeds the presenter's `isLoading`.
