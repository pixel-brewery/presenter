# Class: ViewItemActionRegistry

Resolves the actions contributed by enabled frontend features through [VIEW\_ITEM\_ACTIONS](../variables/VIEW_ITEM_ACTIONS.md).

## Extends

- `ViewItemActionRegistry`

## Constructors

### Constructor

> **new ViewItemActionRegistry**(): `ViewItemActionRegistry`

Constructs a new instance of the `ViewItemActionRegistry` class.

#### Returns

`ViewItemActionRegistry`

#### Throws

Error when a contributed action is malformed or its identifier is duplicated.

#### Overrides

`PortableViewItemActionRegistry.constructor`

## Accessors

### available

#### Get Signature

> **get** **available**(): `ReadonlySignal`\<readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]\>

Available actions in deterministic menu order.

##### Returns

`ReadonlySignal`\<readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]\>

#### Inherited from

`PortableViewItemActionRegistry.available`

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

#### Inherited from

`PortableViewItemActionRegistry.resolve`
