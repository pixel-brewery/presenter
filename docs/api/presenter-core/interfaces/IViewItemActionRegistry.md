# Interface: IViewItemActionRegistry

Resolves the contextual item actions contributed by enabled features.

## Properties

### available

> `readonly` **available**: [`IReadonlySignal`](IReadonlySignal.md)\<readonly [`IViewItemAction`](IViewItemAction.md)[]\>

Available actions in deterministic menu order.

## Methods

### resolve()

> **resolve**(`id`): [`IViewItemAction`](IViewItemAction.md) \| `undefined`

Finds one registered action by its feature-owned identity.

#### Parameters

##### id

`string`

Stable action identifier.

#### Returns

[`IViewItemAction`](IViewItemAction.md) \| `undefined`

The registered action, if present.
