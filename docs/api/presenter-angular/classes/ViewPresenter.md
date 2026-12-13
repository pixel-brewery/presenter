# Abstract Class: ViewPresenter

Signal-based presentation state owned by a [View](View.md).

## Remarks

The presenter binds itself to the destruction of the injector that created it, so it releases its
tracked subscriptions and aborts its in-flight work even when no View ever ran `ngOnDestroy`.
Loading is counted, not flagged: `withLoading` balances one enter against one leave, and an
Observable only counts while something is subscribed to it.

Every concrete presenter carries its own `@Injectable()`: Angular refuses to instantiate a class
that only inherits the decorator.

## Example

```typescript
@Injectable()
class OrderViewPresenter extends ViewPresenter {}
```

## Extends

- `ViewPresenter`

## Constructors

### Constructor

> **new ViewPresenter**(`destroyRef?`): `ViewPresenter`

Constructs a new instance of the `ViewPresenter` class.

#### Parameters

##### destroyRef?

`DestroyRef` = `...`

The destruction scope the presenter disposes with; injected when omitted.

#### Returns

`ViewPresenter`

#### Overrides

`PortableViewPresenter.constructor`

## Accessors

### abortRef

#### Get Signature

> **get** `protected` **abortRef**(): [`AbortRef`](../type-aliases/AbortRef.md)

Cancellation reference for presenter-owned asynchronous work; aborted on disposal.

##### Returns

[`AbortRef`](../type-aliases/AbortRef.md)

#### Inherited from

`PortableViewPresenter.abortRef`

***

### disposed

#### Get Signature

> **get** **disposed**(): `ReadonlySignal`\<`boolean`\>

##### Inherit Doc

##### Returns

`ReadonlySignal`\<`boolean`\>

#### Inherited from

`PortableViewPresenter.disposed`

***

### initialized

#### Get Signature

> **get** **initialized**(): `ReadonlySignal`\<`boolean`\>

##### Inherit Doc

##### Returns

`ReadonlySignal`\<`boolean`\>

#### Inherited from

`PortableViewPresenter.initialized`

***

### isLoading

#### Get Signature

> **get** **isLoading**(): `ReadonlySignal`\<`boolean`\>

##### Inherit Doc

##### Returns

`ReadonlySignal`\<`boolean`\>

#### Inherited from

`PortableViewPresenter.isLoading`

***

### loadingRef

#### Get Signature

> **get** `protected` **loadingRef**(): [`LoadingRef`](../type-aliases/LoadingRef.md)

Loading reference handed to asynchronous commands so their runtime feeds `isLoading`, as in
`asyncCommand(() => this.save(), undefined, this.loadingRef)`.

##### Returns

[`LoadingRef`](../type-aliases/LoadingRef.md)

#### Inherited from

`PortableViewPresenter.loadingRef`

***

### reactivity

#### Get Signature

> **get** `protected` **reactivity**(): [`IReactivity`](../interfaces/IReactivity.md)

Reactivity the presenter was constructed with; behaviors create their state through it.

##### Returns

[`IReactivity`](../interfaces/IReactivity.md)

#### Inherited from

`PortableViewPresenter.reactivity`

## Methods

### dispose()

> **dispose**(): `void`

Aborts in-flight work, unsubscribes every tracked subscription and marks the presenter as
disposed. Repeated calls are ignored.

#### Returns

`void`

#### Inherited from

`PortableViewPresenter.dispose`

***

### initialize()

> **initialize**(): `void`

Marks the presenter as initialized. Override to load the data the View binds to and call
`super.initialize()` first.

#### Returns

`void`

#### Inherited from

`PortableViewPresenter.initialize`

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

`PortableViewPresenter.loading`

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

`PortableViewPresenter.withLoading`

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

`PortableViewPresenter.withLoading`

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

`PortableViewPresenter.withLoading`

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

`PortableViewPresenter.withLoading`
