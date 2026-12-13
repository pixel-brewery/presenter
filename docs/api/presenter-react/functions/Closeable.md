# Function: Closeable()

> **Closeable**\<`T`\>(`base`): [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`ICloseable`](../interfaces/ICloseable.md)\>

Adds a close command with its own enable gate to a presenter.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

The class to extend.

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`ICloseable`](../interfaces/ICloseable.md)\>

An abstract class that additionally implements [ICloseable](../interfaces/ICloseable.md).

## Remarks

The behavior owns the command and the gate; what closing means stays with the presenter, which
overrides `onExecuteClose()`. Executing the command while the gate is closed does nothing, so a
View can bind the command unconditionally.

## Example

```typescript
class OrderDialogViewPresenter extends Closeable(ViewPresenter) {
    public override onExecuteClose(): void {
        this._dialog.close();
    }
}
```
