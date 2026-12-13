# Function: command()

> **command**\<`T`\>(`execute`, `canExecute?`): [`Command`](../type-aliases/Command.md)\<`T`\>

Creates a synchronous [Command](../type-aliases/Command.md) whose gate is a Preact signal.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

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

Binds `createCommand` of the core to the Preact Signals reactivity, so `canExecute` is tracked by
[useSignalValue](useSignalValue.md), [useCommand](useCommand.md) and every Preact `effect`.

## Example

```typescript
private readonly _saveCommand = command(() => this.save(), this._canSave);
```
