# Function: getViewPresenter()

> **getViewPresenter**\<`T`\>(): `T`

Resolves the view presenter provided by the nearest ancestor component.

## Type Parameters

### T

`T` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md) = [`IViewPresenter`](../interfaces/IViewPresenter.md)

The expected presenter type.

## Returns

`T`

The provided presenter.

## Remarks

Call it during component initialization. The type parameter is not checked at runtime; it names the
presenter the ancestor is known to provide.

## Throws

Error when no ancestor provided a presenter through [useViewPresenter](useViewPresenter.md) or
[setViewPresenter](setViewPresenter.md), or from Svelte when called outside component initialization.
