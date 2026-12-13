# Function: commandAttachment()

> **commandAttachment**(`bindings`, `options?`): `Attachment`\<`HTMLElement`\>

Creates a Svelte attachment that binds commands to the events of its element.

## Parameters

### bindings

[`CommandBindings`](../type-aliases/CommandBindings.md)

The event-to-command bindings, for example `{ click: presenter.saveCommand }`.

### options?

[`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md) = `{}`

Parameter, event handling and disabled options.

## Returns

`Attachment`\<`HTMLElement`\>

The attachment; its cleanup removes the listeners and stops the reflection.

## Remarks

Use it with `{@attach}` (Svelte 5.29 or later). The options mirror the Angular `ngpCommand`
directive: `parameter` wins over `parameterFromEvent`, then a `CustomEvent`'s `detail`, then the
event itself; `preventDefault` and `stopPropagation` default to `true`. A `click` command that cannot
execute disables its host, and `disabled` adds the element's own disabled state; pass it here
instead of a separate `disabled` attribute, which would overwrite the reflected state. The disabled
state follows `canExecute` reactively without re-running the attachment. When state read in the
`{@attach}` expression changes, Svelte tears the attachment down and attaches a new one. Modifier
events such as `keydown.enter` are rejected with an error prefixed `command` when the attachment
runs.

## Example

```svelte
<button type="button" {@attach commandAttachment({ click: presenter.saveCommand }, { parameter: order })}>Save</button>
```
