# Function: command()

> **command**\<`T`\>(`execute`, `canExecute?`): [`Command`](../type-aliases/Command.md)\<`T`\>

Creates a synchronous [Command](../type-aliases/Command.md) whose gate is tracked by Svelte.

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

## Example

```typescript
public readonly saveCommand = command(() => this.save(), this.canSave);
```
