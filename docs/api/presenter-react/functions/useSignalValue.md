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

Subscribes through `useSyncExternalStore` with a Preact Signals `effect`, so concurrent rendering
never tears. The subscription is stable per signal and is replaced when another signal is passed.
The value is read untracked, so rendering never subscribes an enclosing reactive context.

## Example

```typescript
const count = useSignalValue(presenter.count);
```
