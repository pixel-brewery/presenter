# Variable: viewMentionRegistry

> `const` **viewMentionRegistry**: [`ViewMentionRegistry`](../classes/ViewMentionRegistry.md)

Application-wide mention registry that selects sources by the current browser location.

## Remarks

Presenters composed with [Mentionable](Mentionable.md) register here while they are initialized. The path is
read from `location.pathname` on every query, so client-side routers that update the history work
without an extra binding; outside a browser the path is empty.
