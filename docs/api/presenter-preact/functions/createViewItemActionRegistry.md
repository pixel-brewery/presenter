# Function: createViewItemActionRegistry()

> **createViewItemActionRegistry**(`actions`): [`ViewItemActionRegistry`](../classes/ViewItemActionRegistry.md)

Creates the registry of view item actions contributed by the enabled features, with its available
actions derived in a Preact signal.

## Parameters

### actions

readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]

The contributed actions.

## Returns

[`ViewItemActionRegistry`](../classes/ViewItemActionRegistry.md)

The registry resolving and ordering the actions.

## Remarks

Hand the registry to `defineViewItemActionable(() => registry, () => reportError)` to build the
application's `ViewItemActionable` behavior.

## Throws

Error when an action is malformed or its identifier is duplicated.
