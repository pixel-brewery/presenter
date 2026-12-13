# Variable: viewMentionRegistry

> `const` **viewMentionRegistry**: [`ViewMentionRegistry`](../classes/ViewMentionRegistry.md)

Application-wide mention registry that selects sources by the browser location path.

## Remarks

Every presenter composed with [Mentionable](Mentionable.md) registers with this instance while it is
initialized. The path is read from `location.pathname` on each query, so both Vue Router history
navigation and plain links are followed.
