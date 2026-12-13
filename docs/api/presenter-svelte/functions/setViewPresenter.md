# Function: setViewPresenter()

> **setViewPresenter**\<`T`\>(`presenter`): `T`

Provides a view presenter to the descendants of the current component.

## Type Parameters

### T

`T` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The presenter type.

## Parameters

### presenter

`T`

The presenter descendants resolve through [getViewPresenter](getViewPresenter.md).

## Returns

`T`

The provided presenter.

## Remarks

Call it during component initialization. It only shares the presenter; the caller keeps owning its
lifecycle. [useViewPresenter](useViewPresenter.md) provides, initializes and disposes in one call.

## Throws

Error from Svelte when called outside component initialization.
