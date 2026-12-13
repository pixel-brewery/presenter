# Class: ViewItemActionRegistry

Resolves the actions contributed by enabled frontend features.

## Remarks

Every action is validated on construction. Availability is reactive: `available` re-evaluates when
an action's `isAvailable` signal changes.

## Implements

- [`IViewItemActionRegistry`](../interfaces/IViewItemActionRegistry.md)

## Constructors

### Constructor

> **new ViewItemActionRegistry**(`reactivity`, `actions`): `ViewItemActionRegistry`

Constructs a new instance of the `ViewItemActionRegistry` class.

#### Parameters

##### reactivity

[`IReactivity`](../interfaces/IReactivity.md)

The reactivity that derives the available actions.

##### actions

readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]

The contributed actions.

#### Returns

`ViewItemActionRegistry`

#### Throws

Error when an action is malformed or its identifier is duplicated.

## Accessors

### available

#### Get Signature

> **get** **available**(): [`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]\>

Available actions in deterministic menu order.

##### Returns

[`IReadonlySignal`](../interfaces/IReadonlySignal.md)\<readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]\>

Available actions in deterministic menu order.

#### Implementation of

[`IViewItemActionRegistry`](../interfaces/IViewItemActionRegistry.md).[`available`](../interfaces/IViewItemActionRegistry.md#available)

## Methods

### resolve()

> **resolve**(`id`): [`IViewItemAction`](../interfaces/IViewItemAction.md) \| `undefined`

Finds one registered action by its feature-owned identity.

#### Parameters

##### id

`string`

Stable action identifier.

#### Returns

[`IViewItemAction`](../interfaces/IViewItemAction.md) \| `undefined`

The registered action, if present.

#### Implementation of

[`IViewItemActionRegistry`](../interfaces/IViewItemActionRegistry.md).[`resolve`](../interfaces/IViewItemActionRegistry.md#resolve)
