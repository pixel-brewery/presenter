# Function: createAsyncAwaitCommand()

> **createAsyncAwaitCommand**\<`T`, `R`\>(`reactivity`, `execute`, `canExecute?`, `loadingRef?`): [`AsyncAwaitCommand`](../type-aliases/AsyncAwaitCommand.md)\<`T`, `R`\>

Creates an [AsyncAwaitCommand](../type-aliases/AsyncAwaitCommand.md) on an explicit reactivity.

## Type Parameters

### T

`T` = `void`

The parameter type of the command.

### R

`R` = `unknown`

The result type of the handler.

## Parameters

### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the command state.

### execute

(`parameter`) => `Promise`\<`R`\>

The asynchronous handler whose outcome is recorded.

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional signal gating execution in addition to the not-executing gate.

### loadingRef?

[`LoadingRefSource`](../type-aliases/LoadingRefSource.md)

Optional loading reference, or a presenter exposing one, entered while running.

## Returns

[`AsyncAwaitCommand`](../type-aliases/AsyncAwaitCommand.md)\<`T`, `R`\>

A new asynchronous command that records its result and error.

## Remarks

Adapters expose this as `asyncAwaitCommand(execute, canExecute, loadingRef)` bound to their native
reactivity.
