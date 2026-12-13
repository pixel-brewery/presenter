# Function: Lockable()

> **Lockable**\<`T`\>(`base`): [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`ILockable`](../interfaces/ILockable.md)\>

Adds a nestable interaction lock around critical presenter operations.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

The class to extend.

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`ILockable`](../interfaces/ILockable.md)\>

An abstract class that additionally implements [ILockable](../interfaces/ILockable.md).

## Remarks

Explicit locks are independent of the presenter's loading state, so background reads stay
non-blocking while a save, an upload or a delete can block the whole View. Locks are counted:
nested and parallel operations keep the View locked until the last one settles. When the
presenter is composed with `Hydratable` — in either order — `isInteractionLocked` additionally
covers the initial hydration.

## Example

```typescript
class OrderViewPresenter extends Lockable(Hydratable(ViewPresenter)) {
    public save(): Promise<void> {
        return this.runLocked(() => this._orders.save());
    }
}
```
