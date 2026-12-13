# Function: useSignalValue()

> **useSignalValue**\<`T`\>(`signal`): `T`

Reads a presenter signal during render and re-renders the component whenever its value changes.

## Type Parameters

### T

`T`

The value type.

## Parameters

### signal

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`T`\>

A signal created by the Preact Signals reactivity, for example a presenter getter or a command's `canExecute`.

## Returns

`T`

The current value of the signal.

## Remarks

Loading this adapter loads `@preact/signals`, whose render integration already tracks a signal that
a component reads during render. This hook is the explicit form that does not depend on that
integration: it reads the value untracked and owns a Preact Signals `effect` per signal, which
re-renders the component when the value differs from the rendered one, including a change between
render and subscription. Passing another signal replaces the subscription.

## Example

```typescript
const count = useSignalValue(presenter.count);
```
