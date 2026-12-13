# Function: toPreactSignal()

> **toPreactSignal**\<`T`\>(`signal`): `ReadonlySignal`\<`T`\>

Returns the Preact signal behind a signal created by `preactReactivity`.

## Type Parameters

### T

`T`

The value type.

## Parameters

### signal

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`T`\>

A signal created by `preactReactivity`.

## Returns

`ReadonlySignal`\<`T`\>

The underlying Preact signal.

## Remarks

Use it to pass presenter state to APIs that expect a Preact signal, for example the `@preact/signals`
JSX text binding or `effect` subscriptions in an adapter.

## Throws

Error when the signal was not created by `preactReactivity`.
