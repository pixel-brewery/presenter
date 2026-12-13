# Function: provideViewPresenter()

> **provideViewPresenter**\<`T`\>(`presenter`): `T`

Provides a presenter to the descendants of the current component.

## Type Parameters

### T

`T` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The concrete presenter type.

## Parameters

### presenter

`T`

The presenter descendants resolve through [injectViewPresenter](injectViewPresenter.md).

## Returns

`T`

The provided presenter.

## Remarks

Only provides; it neither initializes nor disposes the presenter. [useViewPresenter](useViewPresenter.md) calls it
for the presenter it owns. Use it directly when a presenter's lifecycle is owned elsewhere.

## Throws

Error when called outside a component's `setup`.
