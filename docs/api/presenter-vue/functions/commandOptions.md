# Function: commandOptions()

> **commandOptions**(`bindings`, `options?`): [`CommandDirectiveOptions`](../classes/CommandDirectiveOptions.md)

Combines an event-to-command map with binding options for the [vCommand](../variables/vCommand.md) directive.

## Parameters

### bindings

[`CommandBindings`](../type-aliases/CommandBindings.md)

The event-to-command map, for example `{ click: save }`.

### options?

[`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md) = `{}`

The binding options; defaults to none.

## Returns

[`CommandDirectiveOptions`](../classes/CommandDirectiveOptions.md)

The directive value.

## Remarks

The options mirror the inputs of the Angular command directive: `parameter` overrides whatever the
event carries (`null` and `undefined` fall through), `parameterFromEvent` derives the parameter
from the event, `preventDefault` and `stopPropagation` default to `true`, and `disabled` keeps the
host disabled in addition to a `click` command that cannot execute.

## Example

```html
<button v-command="commandOptions({ click: presenter.openCommand }, { parameter: order.id })">Open</button>
```
