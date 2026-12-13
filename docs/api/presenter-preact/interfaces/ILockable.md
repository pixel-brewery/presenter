# Interface: ILockable

Contract of the Lockable presenter behavior: a nestable interaction lock the View can bind to
while a mutation must not be interrupted.

## Properties

### isInteractionLocked

> `readonly` **isInteractionLocked**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether the View must currently prevent interaction. Covers explicit locks and, when the
presenter is also composed with `Hydratable`, the initial hydration phase.

***

### isLocked

> `readonly` **isLocked**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether at least one explicit interaction lock is held.

***

### lockRef

> `readonly` **lockRef**: [`LockRef`](../type-aliases/LockRef.md)

Lock reference for commands and manually coordinated operations.

#### Remarks

Public because TypeScript mixins cannot declare protected members. It is a subclass
integration point — do not bind it from a template.

## Methods

### runLocked()

> **runLocked**\<`T`\>(`operation`): `Promise`\<`T`\>

Runs an operation with the interaction lock held and always releases it, including when the
operation throws or rejects.

#### Type Parameters

##### T

`T`

The result of the operation.

#### Parameters

##### operation

() => `T` \| `PromiseLike`\<`T`\>

The operation to run while locked.

#### Returns

`Promise`\<`T`\>

The result of the operation.

#### Remarks

Public because TypeScript mixins cannot declare protected members. It is a subclass
integration point — do not call it from a template.
