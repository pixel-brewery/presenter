# Function: Pageable()

> **Pageable**\<`T`\>(`base`, `pageSize?`): [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IPageable`](../interfaces/IPageable.md)\>

Adds a paging window and a page-change command to a presenter.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

The class to extend.

### pageSize?

`number` = `DEFAULT_PAGE_SIZE`

Items per page; defaults to [DEFAULT\_PAGE\_SIZE](../variables/DEFAULT_PAGE_SIZE.md).

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IPageable`](../interfaces/IPageable.md)\>

An abstract class that additionally implements [IPageable](../interfaces/IPageable.md).

## Remarks

The behavior owns `skip`/`take`/`total` and derives the one-based `currentPage` from them;
reloading is left to the presenter, which overrides `onPageChanged()`. The command normalises the
three shapes a paginator commonly emits without binding the behavior to any UI library.

## Example

```typescript
class OrderListViewPresenter extends Pageable(ViewPresenter, 50) {
    public override onPageChanged(): void {
        this.load();
    }
}
```
