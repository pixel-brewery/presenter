# Interface: ICommandBindingOptions

Per-element settings that shape how a `CommandBinding` resolves parameters and handles events.

## Extended by

- [`ICommandActionParameter`](ICommandActionParameter.md)

## Properties

### disabled?

> `readonly` `optional` **disabled?**: `boolean` \| `null`

The element's own disabled state; the host is disabled while it is `true` or the `click` command
cannot execute.

***

### parameter?

> `readonly` `optional` **parameter?**: `unknown`

A fixed parameter that overrides whatever the event carries; `null` and `undefined` fall through
to the event.

***

### parameterFromEvent?

> `readonly` `optional` **parameterFromEvent?**: (`event`) => `unknown`

Derives the command parameter from the event when no fixed parameter is set.

#### Parameters

##### event

`unknown`

#### Returns

`unknown`

***

### preventDefault?

> `readonly` `optional` **preventDefault?**: `boolean`

Whether the default browser behavior of the event is prevented. Defaults to `true`.

***

### stopPropagation?

> `readonly` `optional` **stopPropagation?**: `boolean`

Whether the event stops propagating. Defaults to `true`.
