# Function: command()

> **command**\<`T`\>(`execute`, `canExecute?`): [`Command`](../type-aliases/Command.md)\<`T`\>

Creates a synchronous [Command](../type-aliases/Command.md) whose gate is Vue-reactive.

## Type Parameters

### T

`T` = `unknown`

The parameter type of the command.

## Parameters

### execute

(`parameter`) => `void`

The handler invoked by `execute` while the command can execute.

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional signal gating execution; defaults to always executable.

## Returns

[`Command`](../type-aliases/Command.md)\<`T`\>

A new command.

## Example

```typescript
public readonly selectCommand = command<string>((id) => this._selectedId.set(id));
```
