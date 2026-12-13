# Abstract Class: ViewPresenter

Signal-based presentation state owned by a View, independent of any UI framework.

## Remarks

The presenter creates its state through the [IReactivity](../interfaces/IReactivity.md) port it receives, so the signals
are native to the adapter that constructs it. Each adapter's `ViewPresenter` binds its reactivity and
the framework's destruction scope; the scope calls [disposeViewPresenter](../functions/disposeViewPresenter.md) so the presenter
releases its tracked subscriptions and aborts its in-flight work even when no View disposed it.
Loading is counted, not flagged: `withLoading` balances one enter against one leave, and an
Observable only counts while something is subscribed to it.

## Example

```typescript
class OrderViewPresenter extends ViewPresenter {}
```

## Implements

- [`IViewPresenter`](../interfaces/IViewPresenter.md)

## Constructors

### Constructor

> **new ViewPresenter**(`reactivity`): `ViewPresenter`

Constructs a new instance of the `ViewPresenter` class.

#### Parameters

##### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that owns the presenter state and its behaviors' state.

#### Returns

`ViewPresenter`

## Accessors

### abortRef

#### Get Signature

> **get** `protected` **abortRef**(): [`AbortRef`](../type-aliases/AbortRef.md)

Cancellation reference for presenter-owned asynchronous work; aborted on disposal.

##### Returns

[`AbortRef`](../type-aliases/AbortRef.md)

***

### disposed

#### Get Signature

> **get** **disposed**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Becomes `true` after `dispose()` was called.

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Becomes `true` after `dispose()` was called.

#### Implementation of

[`IViewPresenter`](../interfaces/IViewPresenter.md).[`disposed`](../interfaces/IViewPresenter.md#disposed)

***

### initialized

#### Get Signature

> **get** **initialized**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Becomes `true` after `initialize()` was called.

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Becomes `true` after `initialize()` was called.

#### Implementation of

[`IViewPresenter`](../interfaces/IViewPresenter.md).[`initialized`](../interfaces/IViewPresenter.md#initialized)

***

### isLoading

#### Get Signature

> **get** **isLoading**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Emits `true` while at least one tracked operation is active.

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<`boolean`\>

Emits `true` while at least one tracked operation is active.

#### Implementation of

[`IViewPresenter`](../interfaces/IViewPresenter.md).[`isLoading`](../interfaces/IViewPresenter.md#isloading)

***

### loadingRef

#### Get Signature

> **get** `protected` **loadingRef**(): [`LoadingRef`](../type-aliases/LoadingRef.md)

Loading reference handed to asynchronous commands so their runtime feeds `isLoading`, as in
`asyncCommand(() => this.save(), undefined, this.loadingRef)`.

##### Returns

[`LoadingRef`](../type-aliases/LoadingRef.md)

***

### reactivity

#### Get Signature

> **get** `protected` **reactivity**(): [`IReactivity`](../interfaces/IReactivity.md)

Reactivity the presenter was constructed with; behaviors create their state through it.

##### Returns

[`IReactivity`](../interfaces/IReactivity.md)

## Methods

### dispose()

> **dispose**(): `void`

Aborts in-flight work, unsubscribes every tracked subscription and marks the presenter as
disposed. Repeated calls are ignored.

#### Returns

`void`

#### Implementation of

[`IViewPresenter`](../interfaces/IViewPresenter.md).[`dispose`](../interfaces/IViewPresenter.md#dispose)

***

### initialize()

> **initialize**(): `void`

Marks the presenter as initialized. Override to load the data the View binds to and call
`super.initialize()` first.

#### Returns

`void`

#### Implementation of

[`IViewPresenter`](../interfaces/IViewPresenter.md).[`initialize`](../interfaces/IViewPresenter.md#initialize)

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

***

### withLoading()

Dispatches to the tracking strategy that matches the operation.

#### Param

**operation**

The subscription, observable or factory to track.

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
