# Interface: IViewPresenter

Lifecycle and loading contract every presenter of the Model-View-Presenter triad fulfils. A
`View` drives `initialize()` and `dispose()`; the signals let the template react without
knowing which concrete presenter is bound.

## Extends

- [`InitializableRef`](../type-aliases/InitializableRef.md)
- [`DisposableRef`](../type-aliases/DisposableRef.md)

## Properties

### disposed

> `readonly` **disposed**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Becomes `true` after `dispose()` was called.

***

### initialized

> `readonly` **initialized**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Becomes `true` after `initialize()` was called.

***

### isLoading

> `readonly` **isLoading**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Emits `true` while at least one tracked operation is active.

## Methods

### dispose()

> **dispose**(): `void`

Disposes the instance and releases resources.

#### Returns

`void`

#### Inherited from

[`DisposableRef`](../type-aliases/DisposableRef.md).[`dispose`](../type-aliases/DisposableRef.md#dispose)

***

### initialize()

> **initialize**(): `void`

Initializes the instance.

#### Returns

`void`

#### Inherited from

[`InitializableRef`](../type-aliases/InitializableRef.md).[`initialize`](../type-aliases/InitializableRef.md#initialize)
