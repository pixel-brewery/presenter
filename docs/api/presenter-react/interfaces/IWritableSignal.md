# Interface: IWritableSignal()\<T\>

Framework-neutral write contract of a signal.

## Remarks

This is the default shape of [WritableSignal](../type-aliases/WritableSignal.md). Writing a value that is identical to the
current one (`Object.is`) does not notify dependents.

## Extends

- [`IReadonlySignal`](IReadonlySignal.md)\<`T`\>

## Type Parameters

### T

`T`

The value type.

> **IWritableSignal**(): `T`

Reads the current value.

## Returns

`T`

The current value.

## Methods

### asReadonly()

> **asReadonly**(): [`IReadonlySignal`](IReadonlySignal.md)\<`T`\>

Returns a read-only view of this signal.

#### Returns

[`IReadonlySignal`](IReadonlySignal.md)\<`T`\>

A signal that reads the same value but cannot write it.

***

### set()

> **set**(`value`): `void`

Replaces the current value.

#### Parameters

##### value

`T`

The new value.

#### Returns

`void`

***

### update()

> **update**(`updateFn`): `void`

Replaces the current value with the result of a projection of it.

#### Parameters

##### updateFn

(`value`) => `T`

Receives the current value and returns the next one.

#### Returns

`void`
