# Class: SignalSubject\<T\>

Holds its latest value as an Angular signal and synchronously notifies subscribers.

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

`PortableSignalSubject<T>.constructor`

## Accessors

### value

#### Get Signature

> **get** **value**(): `T` \| `undefined`

The latest emitted value, or `undefined` before the first emission.

##### Returns

`T` \| `undefined`

#### Inherited from

`PortableSignalSubject.value`

## Methods

### asReadonly()

> **asReadonly**(): `ReadonlySignal`\<`T` \| `undefined`\>

Returns a read-only signal that follows the latest emitted value.

#### Returns

`ReadonlySignal`\<`T` \| `undefined`\>

The subject's read-only signal.

#### Inherited from

`PortableSignalSubject.asReadonly`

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

`PortableSignalSubject.derive`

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

`PortableSignalSubject.next`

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

`PortableSignalSubject.pipe`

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

`PortableSignalSubject.subscribe`
