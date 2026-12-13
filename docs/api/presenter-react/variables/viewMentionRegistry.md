# Variable: viewMentionRegistry

> `const` **viewMentionRegistry**: [`ViewMentionRegistry`](../classes/ViewMentionRegistry.md)

Application-wide mention registry that selects sources by the current browser location path.

## Remarks

[Mentionable](Mentionable.md) presenters register with this instance while they are initialized. Mention
pickers read `viewMentionRegistry.items(query)`.
