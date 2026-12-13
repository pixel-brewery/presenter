# Type Alias: PresenterBehaviorReturn\<TBase, TBehavior\>

> **PresenterBehaviorReturn**\<`TBase`, `TBehavior`\> = (abstract new (...`args`) => `TBehavior`) & `TBase`

Result of applying a presenter behavior: the base class constructor intersected with the
behavior's own contract, so composed presenters keep every member of every applied behavior.

## Type Parameters

### TBase

`TBase`

The constructor type the behavior was applied to.

### TBehavior

`TBehavior` = `object`

The contract the behavior adds.

## Remarks

The rest parameter must stay `any[]` for the same reason as in [PresenterBehaviorBase](PresenterBehaviorBase.md):
TypeScript only accepts a mixin constructor declared that way.
