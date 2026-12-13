# Interface: IReactivity

Port through which the portable presenter runtime creates reactive state.

## Remarks

Each adapter implements this port with its native reactivity so that templates, components and
effects of that framework track presenter state without a bridge. Implementations must use
`Object.is` equality for both writable and computed signals, evaluate computed signals lazily and
keep reads synchronous.

## Methods

### computed()

> **computed**\<`T`\>(`computation`): `ReadonlySignal`\<`T`\>

Creates a computed signal that derives its value from the signals it reads.

#### Type Parameters

##### T

`T`

The value type.

#### Parameters

##### computation

() => `T`

Pure function deriving the value.

#### Returns

`ReadonlySignal`\<`T`\>

A read-only signal that recomputes when a dependency changes.

***

### isWritableSignal()

> **isWritableSignal**\<`T`\>(`value`): `value is WritableSignal<T>`

Determines whether a value is a writable signal created by this reactivity.

#### Type Parameters

##### T

`T`

The value type.

#### Parameters

##### value

`T` \| `WritableSignal`\<`T`\>

The candidate.

#### Returns

`value is WritableSignal<T>`

`true` when `value` is a writable signal of this adapter.

***

### signal()

> **signal**\<`T`\>(`initialValue`): `WritableSignal`\<`T`\>

Creates a writable signal.

#### Type Parameters

##### T

`T`

The value type.

#### Parameters

##### initialValue

`T`

The initial value.

#### Returns

`WritableSignal`\<`T`\>

A writable signal holding `initialValue`.
