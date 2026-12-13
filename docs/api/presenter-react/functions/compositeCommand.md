# Function: compositeCommand()

> **compositeCommand**\<`T`\>(`canExecute?`): [`CompositeCommand`](../type-aliases/CompositeCommand.md)\<`T`\>

Creates a [CompositeCommand](../type-aliases/CompositeCommand.md) whose queue and gate live in Preact signals.

## Type Parameters

### T

`T` = `void`

The parameter type passed to every child.

## Parameters

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional external gate; the composite additionally requires a non-empty queue whose children can all execute.

## Returns

[`CompositeCommand`](../type-aliases/CompositeCommand.md)\<`T`\>

A new composite command.
