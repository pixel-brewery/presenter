# Type Alias: PresenterBehaviorBase

> **PresenterBehaviorBase** = abstract new (...`args`) => [`ViewPresenter`](../classes/ViewPresenter.md)

Constraint every presenter behavior places on the class it is applied to: an abstract constructor
producing a [ViewPresenter](../classes/ViewPresenter.md).

## Parameters

### args

...`any`[]

## Returns

[`ViewPresenter`](../classes/ViewPresenter.md)

## Remarks

TypeScript accepts a class expression extending a generic base only when that base is declared
with a single rest parameter of type `any[]` (TS2545), so the parameter list cannot be narrowed.
Behaviors never read these arguments; they only forward them to the base constructor.
