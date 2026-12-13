# Interface: ISignalKind

Type-level description of an adapter's native signal types.

## Remarks

TypeScript has no higher-kinded types, so an adapter describes its signal types with the
polymorphic `this['value']` and registers the description through `IReactiveTypes`. Example:
`readonlySignal: Signal<this['value']>`.

## Properties

### readonlySignal

> `readonly` **readonlySignal**: `unknown`

The adapter's read-only signal type for `this['value']`.

***

### value

> `readonly` **value**: `unknown`

Placeholder for the value type the portable signal aliases apply.

***

### writableSignal

> `readonly` **writableSignal**: `unknown`

The adapter's writable signal type for `this['value']`.
