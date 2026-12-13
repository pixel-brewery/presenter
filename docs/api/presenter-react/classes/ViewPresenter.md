# Abstract Class: ViewPresenter

Signal-based presentation state owned by a View, with its state in Preact signals.

## Remarks

Extends the core presenter with the Preact Signals reactivity, so concrete presenters take no
constructor argument and compose behaviors such as `Closeable(ViewPresenter)`. A component creates
and owns its presenter through [useViewPresenter](../functions/useViewPresenter.md), which initializes it on mount and disposes
it on unmount. Construct presenters without side effects and start work in `initialize()`.

## Example

```typescript
class CounterViewPresenter extends ViewPresenter {
    private readonly _count = this.reactivity.signal(0);
}
```

## Extends

- `ViewPresenter`

## Constructors

### Constructor

> **new ViewPresenter**(): `ViewPresenter`

Constructs a new instance of the `ViewPresenter` class on the Preact Signals reactivity.

#### Returns

`ViewPresenter`

#### Overrides

`CoreViewPresenter.constructor`

## Accessors

### abortRef

#### Get Signature

> **get** `protected` **abortRef**(): [`AbortRef`](../type-aliases/AbortRef.md)

Cancellation reference for presenter-owned asynchronous work; aborted on disposal.

##### Returns

[`AbortRef`](../type-aliases/AbortRef.md)

#### Inherited from

`CoreViewPresenter.abortRef`

***

### disposed

#### Get Signature

> **get** **disposed**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

##### Inherit Doc

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

#### Inherited from

`CoreViewPresenter.disposed`

***

### initialized

#### Get Signature

> **get** **initialized**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

##### Inherit Doc

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

#### Inherited from

`CoreViewPresenter.initialized`

***

### isLoading

#### Get Signature

> **get** **isLoading**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

##### Inherit Doc

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

#### Inherited from

`CoreViewPresenter.isLoading`

***

### loadingRef

#### Get Signature

> **get** `protected` **loadingRef**(): [`LoadingRef`](../type-aliases/LoadingRef.md)

Loading reference handed to asynchronous commands so their runtime feeds `isLoading`, as in
`asyncCommand(() => this.save(), undefined, this.loadingRef)`.

##### Returns

[`LoadingRef`](../type-aliases/LoadingRef.md)

#### Inherited from

`CoreViewPresenter.loadingRef`

***

### reactivity

#### Get Signature

> **get** `protected` **reactivity**(): [`IReactivity`](../interfaces/IReactivity.md)

Reactivity the presenter was constructed with; behaviors create their state through it.

##### Returns

[`IReactivity`](../interfaces/IReactivity.md)

#### Inherited from

`CoreViewPresenter.reactivity`

## Methods

### dispose()

> **dispose**(): `void`

Aborts in-flight work, unsubscribes every tracked subscription and marks the presenter as
disposed. Repeated calls are ignored.

#### Returns

`void`

#### Inherited from

`CoreViewPresenter.dispose`

***

### initialize()

> **initialize**(): `void`

Marks the presenter as initialized. Override to load the data the View binds to and call
`super.initialize()` first.

#### Returns

`void`

#### Inherited from

`CoreViewPresenter.initialize`

***

### loading()

> `protected` **loading**(`value`): `void`

Balances the loading counter for work managed directly by a presenter subclass.

#### Parameters

##### value

`boolean`

Whether an operation starts (`true`) or finishes (`false`).

#### Returns

`void`

#### Inherited from

`CoreViewPresenter.loading`

***

### withLoading()

#### Call Signature

> `protected` **withLoading**(`operation`): `Subscription`

Balances the loading state around an operation.

##### Parameters

###### operation

`Subscription`

The subscription to track.

##### Returns

`Subscription`

The same subscription, counted until it closes.

##### Remarks

A `Subscription` counts from the moment it is handed over until it closes or is unsubscribed
and is released on disposal. An `Observable` is wrapped so every attached subscriber counts
separately and is released on disposal. A factory is invoked immediately; its `Observable` result
is wrapped, any other result is adopted as a promise that counts until it settles.

##### Inherited from

`CoreViewPresenter.withLoading`

#### Call Signature

> `protected` **withLoading**\<`T`\>(`operation`): `Observable`\<`T`\>

Counts every subscriber of an observable as loading until its subscription ends.

##### Type Parameters

###### T

`T`

##### Parameters

###### operation

`Observable`\<`T`\>

The observable to track.

##### Returns

`Observable`\<`T`\>

The tracked observable.

##### Inherited from

`CoreViewPresenter.withLoading`

#### Call Signature

> `protected` **withLoading**\<`T`\>(`operation`): `Observable`\<`T`\>

Invokes an observable factory and counts every subscriber of its result as loading.

##### Type Parameters

###### T

`T`

##### Parameters

###### operation

() => `Observable`\<`T`\>

The factory that creates the observable.

##### Returns

`Observable`\<`T`\>

The tracked observable.

##### Inherited from

`CoreViewPresenter.withLoading`

#### Call Signature

> `protected` **withLoading**\<`T`\>(`operation`): `Promise`\<`T`\>

Invokes a factory and counts it as loading until its result settles.

##### Type Parameters

###### T

`T`

##### Parameters

###### operation

() => `T` \| `Promise`\<`T`\>

The factory whose result is awaited.

##### Returns

`Promise`\<`T`\>

A promise of the factory's result.

##### Inherited from

`CoreViewPresenter.withLoading`
