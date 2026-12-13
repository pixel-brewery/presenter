# Class: SignalSubject\<T\>

Holds its latest value in a Preact signal and synchronously notifies subscribers.

## Remarks

Binds the core `SignalSubject` to the Preact Signals reactivity, so `asReadonly()` can be read with
[useSignalValue](../functions/useSignalValue.md). Subjects derived through `pipe` share the same reactivity.

## Extends

- `SignalSubject`\<`T`\>

## Type Parameters

### T

`T`

The emitted value type.

## Constructors

### Constructor

> **new SignalSubject**\<`T`\>(`initial?`): `SignalSubject`\<`T`\>

Creates a subject with an optional initial value.

#### Parameters

##### initial?

`T`

The value replayed to new subscribers; `undefined` is not replayed.

#### Returns

`SignalSubject`\<`T`\>

#### Overrides

`CoreSignalSubject<T>.constructor`

## Accessors

### value

#### Get Signature

> **get** **value**(): `T` \| `undefined`

The latest emitted value, or `undefined` before the first emission.

##### Returns

`T` \| `undefined`

#### Inherited from

`CoreSignalSubject.value`

## Methods

### asReadonly()

> **asReadonly**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`T` \| `undefined`\>

Returns a read-only signal that follows the latest emitted value.

#### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`T` \| `undefined`\>

The subject's read-only signal.

#### Inherited from

`CoreSignalSubject.asReadonly`

***

### derive()

> **derive**\<`R`\>(): `SignalSubject`\<`R`\>

Creates an empty subject on the same reactivity, for operators that derive a new stream.

#### Type Parameters

##### R

`R`

The value type of the derived subject.

#### Returns

`SignalSubject`\<`R`\>

A new subject without an initial value.

#### Inherited from

`CoreSignalSubject.derive`

***

### next()

> **next**(`value`): `void`

Updates the signal and notifies each current subscriber, including for repeated values.

#### Parameters

##### value

`T`

The value to emit.

#### Returns

`void`

#### Inherited from

`CoreSignalSubject.next`

***

### pipe()

> **pipe**\<`R`\>(...`operators`): `SignalSubject`\<`R`\>

Applies signal operators in order.

#### Type Parameters

##### R

`R`

The final value type.

#### Parameters

##### operators

...[`SignalOperator`](../type-aliases/SignalOperator.md)\<`any`, `any`\>[]

The transformations to apply.

#### Returns

`SignalSubject`\<`R`\>

The transformed subject.

#### Inherited from

`CoreSignalSubject.pipe`

***

### subscribe()

> **subscribe**(`callback`): () => `void`

Subscribes and immediately replays the latest value when it is defined.

#### Parameters

##### callback

(`value`) => `void`

The observer invoked for each emission.

#### Returns

A function that removes the observer.

() => `void`

#### Inherited from

`CoreSignalSubject.subscribe`
