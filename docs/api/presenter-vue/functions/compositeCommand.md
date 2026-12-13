# Function: compositeCommand()

> **compositeCommand**\<`T`\>(`canExecute?`): [`CompositeCommand`](../type-aliases/CompositeCommand.md)\<`T`\>

Creates a [CompositeCommand](../type-aliases/CompositeCommand.md) that executes its registered commands together and whose gate
is Vue-reactive.

## Type Parameters

### T

`T` = `void`

The parameter type shared by the registered commands.

## Parameters

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional signal gating execution in addition to the registered commands' gates.

## Returns

[`CompositeCommand`](../type-aliases/CompositeCommand.md)\<`T`\>

A new composite command without registered commands.
