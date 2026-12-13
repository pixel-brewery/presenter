# Function: createAsyncCommand()

> **createAsyncCommand**\<`T`\>(`reactivity`, `execute`, `canExecute?`, `loadingRef?`): [`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

Creates an [AsyncCommand](../type-aliases/AsyncCommand.md) on an explicit reactivity.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the command state.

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

Adapters expose this as `asyncCommand(execute, canExecute, loadingRef)` bound to their native
reactivity.
