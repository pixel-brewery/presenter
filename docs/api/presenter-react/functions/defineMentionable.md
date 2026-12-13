# Function: defineMentionable()

> **defineMentionable**(`resolveRegistry`): \<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

Creates the Mentionable presenter behavior for a registry resolution strategy.

## Parameters

### resolveRegistry

() => [`IViewMentionRegistry`](../interfaces/IViewMentionRegistry.md)

Returns the registry a new presenter registers with.

## Returns

The Mentionable behavior.

\<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

## Remarks

The returned behavior registers a presenter's mention source for the duration of its initialized
lifecycle. `resolveRegistry` runs once per presenter while its fields initialize, so an adapter may
resolve the registry from the active injection context. Adapters export the result as `Mentionable`.
