# Interface: ICommandActionParameter

Parameter of the [commandAction](../functions/commandAction.md) Svelte action: the bindings plus the options of the binding.

## Extends

- [`ICommandBindingOptions`](ICommandBindingOptions.md)

## Properties

### bindings

> `readonly` **bindings**: [`CommandBindings`](../type-aliases/CommandBindings.md)

The event-to-command bindings, for example `{ click: presenter.saveCommand }`.

***

### disabled?

> `readonly` `optional` **disabled?**: `boolean` \| `null`

The element's own disabled state; the host is disabled while it is `true` or the `click` command
cannot execute.

#### Inherited from

[`ICommandBindingOptions`](ICommandBindingOptions.md).[`disabled`](ICommandBindingOptions.md#disabled)

***

### parameter?

> `readonly` `optional` **parameter?**: `unknown`

A fixed parameter that overrides whatever the event carries; `null` and `undefined` fall through
to the event.

#### Inherited from

[`ICommandBindingOptions`](ICommandBindingOptions.md).[`parameter`](ICommandBindingOptions.md#parameter)

***

### parameterFromEvent?

> `readonly` `optional` **parameterFromEvent?**: (`event`) => `unknown`

Derives the command parameter from the event when no fixed parameter is set.

#### Parameters

##### event

`unknown`

#### Returns

`unknown`

#### Inherited from

[`ICommandBindingOptions`](ICommandBindingOptions.md).[`parameterFromEvent`](ICommandBindingOptions.md#parameterfromevent)

***

### preventDefault?

> `readonly` `optional` **preventDefault?**: `boolean`

Whether the default browser behavior of the event is prevented. Defaults to `true`.

#### Inherited from

[`ICommandBindingOptions`](ICommandBindingOptions.md).[`preventDefault`](ICommandBindingOptions.md#preventdefault)

***

### stopPropagation?

> `readonly` `optional` **stopPropagation?**: `boolean`

Whether the event stops propagating. Defaults to `true`.

#### Inherited from

[`ICommandBindingOptions`](ICommandBindingOptions.md).[`stopPropagation`](ICommandBindingOptions.md#stoppropagation)
