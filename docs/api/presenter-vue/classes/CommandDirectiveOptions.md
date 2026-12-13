# Class: CommandDirectiveOptions

Value of the [vCommand](../variables/vCommand.md) directive that carries binding options next to the event-to-command
map.

## Remarks

Create it with [commandOptions](../functions/commandOptions.md). The directive tells it apart from a plain map by its class,
so an event may be named like any option without ambiguity.

## Constructors

### Constructor

> **new CommandDirectiveOptions**(`bindings`, `options`): `CommandDirectiveOptions`

Constructs a new instance of the `CommandDirectiveOptions` class.

#### Parameters

##### bindings

[`CommandBindings`](../type-aliases/CommandBindings.md)

The event-to-command map, for example `{ click: save }`.

##### options

[`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md)

The parameter, default-prevention, propagation and disabled settings.

#### Returns

`CommandDirectiveOptions`

## Accessors

### bindings

#### Get Signature

> **get** **bindings**(): [`CommandBindings`](../type-aliases/CommandBindings.md)

The event-to-command map.

##### Returns

[`CommandBindings`](../type-aliases/CommandBindings.md)

***

### options

#### Get Signature

> **get** **options**(): [`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md)

The binding options; omitted settings keep their defaults.

##### Returns

[`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md)
