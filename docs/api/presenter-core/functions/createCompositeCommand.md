# Function: createCompositeCommand()

> **createCompositeCommand**\<`T`\>(`reactivity`, `canExecute?`): [`CompositeCommand`](../type-aliases/CompositeCommand.md)\<`T`\>

Creates a [CompositeCommand](../type-aliases/CompositeCommand.md) on an explicit reactivity.

## Type Parameters

### T

`T` = `void`

The parameter type passed to every child.

## Parameters

### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the queue state.

### canExecute?

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Optional external gate; the composite additionally requires a non-empty queue whose children can all execute.

## Returns

[`CompositeCommand`](../type-aliases/CompositeCommand.md)\<`T`\>

A new composite command.

## Remarks

Adapters expose this as `compositeCommand(canExecute)` bound to their native reactivity.
