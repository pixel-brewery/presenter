# Function: useCommand()

> **useCommand**(`bindings`, `options?`): `RefCallback`\<`HTMLElement`\>

Binds presenter commands to the events of the element that receives the returned ref.

## Parameters

### bindings

[`CommandBindings`](../type-aliases/CommandBindings.md)

Event-to-command map, for example `{ click: presenter.saveCommand }`.

### options?

[`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md) = `{}`

Parameter resolution, event handling and the element's own disabled state.

## Returns

`RefCallback`\<`HTMLElement`\>

A stable ref callback to place on the host element.

## Remarks

The ref callback owns a `CommandBinding` for as long as React keeps the element attached and
disposes it through React 19's ref cleanup, which removes every listener. When the bindings change
the listeners are replaced; an inline binding map with the same commands keeps them. The `disabled`
property of a host bound to `click` follows the command's `canExecute` reactively, combined with the
`disabled` option, so pass `disabled` here rather than as an element property.

The command parameter is resolved as in every adapter: `parameter`, then `parameterFromEvent`, then
a `CustomEvent`'s `detail`, then the event. The default action is prevented and propagation stopped
unless `preventDefault` or `stopPropagation` is `false`. Options are read when an event fires, so
they always reflect the latest render.

## Throws

Error when an event name uses modifier syntax such as `keydown.enter`; the message starts with `useCommand`.

## Example

```typescript
const saveRef = useCommand({ click: presenter.saveCommand }, { parameter: order });
return createElement('button', { ref: saveRef }, 'Save');
```
