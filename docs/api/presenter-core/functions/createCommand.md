# Function: createCommand()

> **createCommand**\<`T`\>(`reactivity`, `execute`, `canExecute?`): [`Command`](../type-aliases/Command.md)\<`T`\>

Creates a synchronous [Command](../type-aliases/Command.md) on an explicit reactivity.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the command's gate.

### execute

(`parameter`) => `void`

The handler invoked by [Command.execute](../type-aliases/Command.md#execute).

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional signal gating execution; defaults to always executable.

## Returns

[`Command`](../type-aliases/Command.md)\<`T`\>

A new command.

## Remarks

Adapters expose this as `command(execute, canExecute)` bound to their native reactivity.
