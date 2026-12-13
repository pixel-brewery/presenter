# Function: createViewItemActionRegistry()

> **createViewItemActionRegistry**(`actions`): [`ViewItemActionRegistry`](../classes/ViewItemActionRegistry.md)

Creates a registry of the item actions contributed by the application's features.

## Parameters

### actions

readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]

The contributed actions.

## Returns

[`ViewItemActionRegistry`](../classes/ViewItemActionRegistry.md)

The registry, with every action validated.

## Remarks

`available` is a Svelte-tracked signal that re-evaluates when an action's `isAvailable` changes.
Pass the registry to `defineViewItemActionable` to build the `ViewItemActionable` behavior.

## Throws

Error when an action is malformed or its identifier is duplicated.
