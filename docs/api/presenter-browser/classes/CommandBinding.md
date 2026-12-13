# Class: CommandBinding

Binds commands to the events of one host element, independent of any UI framework.

## Remarks

The binding is an explicit event-to-command map rather than one command per event, so a single
element can answer several events without stacking bindings. Modifier syntax such as
`keydown.enter` is rejected: plain DOM listeners are attached, and a modifier event would silently
never fire.

The command parameter is resolved in order: an explicit `parameter` wins, then `parameterFromEvent`,
then the `detail` of a `CustomEvent`, and finally the event itself. The default action is prevented
and propagation stopped before the gate is checked, both unless disabled through the options.

A `click` command that cannot execute disables its host, so a click is never swallowed silently.
Framework adapters call [CommandBinding.update](#update) when the bindings change and
[CommandBinding.reflectDisabledState](#reflectdisabledstate) from a reactive effect, so the host follows
`canExecute`.

## Example

```typescript
const binding = new CommandBinding(button, () => ({ parameter: order }));
binding.update({ click: presenter.saveCommand });
```

## Constructors

### Constructor

> **new CommandBinding**(`element`, `readOptions?`, `errorSource?`): `CommandBinding`

Constructs a new instance of the `CommandBinding` class.

#### Parameters

##### element

`HTMLElement`

The host element the listeners are attached to.

##### readOptions?

() => [`ICommandBindingOptions`](../interfaces/ICommandBindingOptions.md)

Reads the current options; called for every event and disabled-state reflection.

##### errorSource?

`string` = `'CommandBinding'`

Name that prefixes validation errors, typically the adapter's binding name.

#### Returns

`CommandBinding`

## Accessors

### bindings

#### Get Signature

> **get** **bindings**(): [`CommandBindings`](../type-aliases/CommandBindings.md)

The bindings currently attached.

##### Returns

[`CommandBindings`](../type-aliases/CommandBindings.md)

## Methods

### dispose()

> **dispose**(): `void`

Removes every listener this binding attached.

#### Returns

`void`

***

### reflectDisabledState()

> **reflectDisabledState**(`bindings?`): `void`

Disables a host whose `click` command cannot execute, combined with the element's own disabled
option. Hosts without a `disabled` property and bindings without `click` are left untouched.

#### Parameters

##### bindings?

[`CommandBindings`](../type-aliases/CommandBindings.md) = `...`

The bindings to reflect; defaults to the bindings last passed to [CommandBinding.update](#update).

#### Returns

`void`

#### Remarks

Reads `canExecute()` of the `click` command, so calling this from a reactive effect re-runs it
when the gate changes.

***

### update()

> **update**(`bindings`): `void`

Validates the bindings and replaces every attached listener with listeners for them.

#### Parameters

##### bindings

[`CommandBindings`](../type-aliases/CommandBindings.md)

The event-to-command bindings to attach.

#### Returns

`void`

#### Throws

Error when an event name contains modifier syntax (`.`); the previous listeners stay attached.
