# Class: CommandDirective

Binds commands to the events of the host element.

## Remarks

The binding is an explicit event-to-command map rather than one command per event, so a single
element can answer several events — a Mosaik control that raises both `click` and a custom
`revealed` event, for instance — without stacking directives. Modifier syntax such as
`keydown.enter` is deliberately rejected: this directive attaches plain DOM listeners, and a
modifier key would silently never fire.

The command parameter is resolved in three steps: an explicit `presenterCommandParameter` wins, then
a mapper supplied through `presenterCommandParameterFromEvent`, then the `detail` of a
`CustomEvent`, and finally the event itself.

A `click` command that cannot execute disables its host, so a click is never swallowed silently. A
`[disabled]` binding on the same element still applies: the host is disabled while either is true.
Commands that must stay clickable — for example to report why an action is not possible — keep
`canExecute` true and explain the reason when they run.

The DOM behavior is implemented once by `CommandBinding` of `@pixel-brewery/presenter-browser`; this
directive drives it from Angular inputs and effects.

## Example

```html
<button type="button" [presenterCommand]="{ click: save }">Save</button>
```

## Constructors

### Constructor

> **new CommandDirective**(`elementRef?`, `destroyRef?`): `CommandDirective`

Constructs a new instance of the `CommandDirective` class.

#### Parameters

##### elementRef?

`ElementRef`\<`HTMLElement`\> = `...`

The host element the listeners are attached to.

##### destroyRef?

`DestroyRef` = `...`

The lifetime the listeners are bound to.

#### Returns

`CommandDirective`

## Properties

### command

> `readonly` **command**: `ModelSignal`\<`Readonly`\<`Record`\<`string`, [`Command`](../type-aliases/Command.md)\<`unknown`\>\>\>\>

The event-to-command bindings, for example `{ click: save, revealed: reveal }`.

***

### commandParameter

> `readonly` **commandParameter**: `InputSignal`\<`unknown`\>

A fixed parameter that overrides whatever the event carries.

***

### commandParameterFromEvent

> `readonly` **commandParameterFromEvent**: `InputSignal`\<((`event`) => `unknown`) \| `undefined`\>

Derives the command parameter from the event.

***

### disabled

> `readonly` **disabled**: `InputSignal`\<`boolean` \| `null` \| `undefined`\>

The element's own `[disabled]` binding; the host is disabled while it is set or the `click` command cannot execute.

***

### preventDefault

> `readonly` **preventDefault**: `InputSignal`\<`boolean`\>

Whether the default browser behavior of the event is prevented.

***

### stopPropagation

> `readonly` **stopPropagation**: `InputSignal`\<`boolean`\>

Whether the event stops propagating.
