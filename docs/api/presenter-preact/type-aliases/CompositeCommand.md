# Type Alias: CompositeCommand\<T\>

> **CompositeCommand**\<`T`\> = [`Command`](Command.md)\<`T`\> & `object`

A [Command](Command.md) that owns an ordered queue of child commands and executes them sequentially in
FIFO order with the same parameter.

## Type Parameters

### T

`T` = `void`

The parameter type passed to every child.

## Type Declaration

### clear()

> **clear**(): `void`

Removes every child command.

#### Returns

`void`

### count

> `readonly` **count**: [`ReadonlySignal`](ReadonlySignal.md)\<`number`\>

The number of registered child commands.

### has()

> **has**(`command`): `boolean`

Returns whether the child command is registered.

#### Parameters

##### command

[`Command`](Command.md)\<`T`\>

The command to look up.

#### Returns

`boolean`

`true` when the command is part of the queue.

### register()

> **register**(`command`): `void`

Appends a child command to the queue.

#### Parameters

##### command

[`Command`](Command.md)\<`T`\>

The command to register.

#### Returns

`void`

#### Throws

Error when the command is `null`/`undefined` or already registered.

### unregister()

> **unregister**(`command`): `void`

Removes a child command from the queue.

#### Parameters

##### command

[`Command`](Command.md)\<`T`\>

The command to unregister.

#### Returns

`void`

#### Throws

Error when the command is `null`/`undefined` or not registered.

## Remarks

The composite is executable only when the queue is non-empty, the optional external gate is `true`
and every child can execute. Registration is reference-based: a child may be registered once.
