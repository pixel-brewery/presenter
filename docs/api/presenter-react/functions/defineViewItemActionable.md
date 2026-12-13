# Function: defineViewItemActionable()

> **defineViewItemActionable**(`resolveRegistry`, `resolveErrorHandler`): \<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IViewItemActionable`](../interfaces/IViewItemActionable.md)\>

Creates the ViewItemActionable presenter behavior for a registry and error handling strategy.

## Parameters

### resolveRegistry

() => [`IViewItemActionRegistry`](../interfaces/IViewItemActionRegistry.md)

Returns the registry a new presenter reads its actions from.

### resolveErrorHandler

() => (`error`) => `void`

Returns the handler that receives errors thrown by executed actions.

## Returns

The ViewItemActionable behavior.

\<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IViewItemActionable`](../interfaces/IViewItemActionable.md)\>

## Remarks

The returned behavior adds generic, registry-backed item actions to a mentionable presenter. Both
resolvers run once per presenter while its fields initialize, so an adapter may resolve them from
the active injection context. A failing action is reported to the error handler instead of
rejecting. Adapters export the result as `ViewItemActionable`.
