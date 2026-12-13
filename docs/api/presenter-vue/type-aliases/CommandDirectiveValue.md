# Type Alias: CommandDirectiveValue

> **CommandDirectiveValue** = [`CommandBindings`](CommandBindings.md) \| [`CommandDirectiveOptions`](../classes/CommandDirectiveOptions.md) \| `null` \| `undefined`

Value accepted by the [vCommand](../variables/vCommand.md) directive: a plain event-to-command map such as
`{ click: save }`, or a map with options created by [commandOptions](../functions/commandOptions.md). `null` and `undefined`
bind nothing.
