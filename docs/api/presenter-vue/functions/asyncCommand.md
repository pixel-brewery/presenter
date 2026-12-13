# Function: asyncCommand()

> **asyncCommand**\<`T`\>(`execute`, `canExecute?`, `loadingRef?`): [`AsyncCommand`](../type-aliases/AsyncCommand.md)\<`T`\>

Creates an [AsyncCommand](../type-aliases/AsyncCommand.md) whose execution state is Vue-reactive.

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

The command cannot execute while a previous execution is still running. A presenter passes its
protected `this.loadingRef` so the execution feeds its `isLoading` signal.

## Example

```typescript
public readonly saveCommand = asyncCommand(() => this.save(), this.canSave, this.loadingRef);
```
