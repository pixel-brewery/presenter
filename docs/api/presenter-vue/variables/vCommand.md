# Variable: vCommand

> `const` **vCommand**: `ObjectDirective`\<`HTMLElement`, [`CommandDirectiveValue`](../type-aliases/CommandDirectiveValue.md)\>

Binds commands to the events of its host element (`v-command`).

## Remarks

The value is an explicit event-to-command map, so one element can answer several events:
`v-command="{ click: presenter.saveCommand }"`. Options travel with [commandOptions](../functions/commandOptions.md):
`v-command="commandOptions({ click: open }, { parameter: id })"`. Event modifier syntax such as
`keydown.enter`, Vue directive arguments and directive modifiers are rejected with a `vCommand:`
error instead of silently never firing.

The command parameter resolves in order: the `parameter` option, then `parameterFromEvent`, then the
`detail` of a `CustomEvent`, and finally the event itself. The default action is prevented and
propagation stopped unless disabled through the options.

A `click` command that cannot execute disables its host, so a click is never swallowed silently;
the host's own `disabled` binding and the `disabled` option still apply. A post-flush
`watchEffect` follows the gate reactively. Listeners are re-attached only when the bound commands
change, and everything is released when the element unmounts. The DOM work is delegated to the
framework-neutral `CommandBinding` of `@pixel-brewery/presenter-browser`.

Register it globally with `app.directive('command', vCommand)`, or import it into
`<script setup>`, where the `vCommand` name makes it available as `v-command`.

## Example

```html
<button type="button" v-command="{ click: presenter.saveCommand }">Save</button>
```
