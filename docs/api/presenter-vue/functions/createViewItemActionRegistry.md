# Function: createViewItemActionRegistry()

> **createViewItemActionRegistry**(`actions`): [`ViewItemActionRegistry`](../classes/ViewItemActionRegistry.md)

Creates a registry of view item actions whose availability is Vue-reactive.

## Parameters

### actions

readonly [`IViewItemAction`](../interfaces/IViewItemAction.md)[]

The contributed actions.

## Returns

[`ViewItemActionRegistry`](../classes/ViewItemActionRegistry.md)

The registry resolving the actions.

## Remarks

Pass the registry to `defineViewItemActionable` to build the `ViewItemActionable` behavior of an
application, typically together with the application's error handler.

## Throws

Error when an action is malformed or its identifier is duplicated.

## Example

```typescript
const registry = createViewItemActionRegistry([archiveAction]);
export const ViewItemActionable = defineViewItemActionable(() => registry, () => reportError);
```
