# Function: injectViewPresenter()

> **injectViewPresenter**\<`T`\>(): `T`

Resolves the presenter provided by the nearest ancestor View component.

## Type Parameters

### T

`T` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md) = [`IViewPresenter`](../interfaces/IViewPresenter.md)

The concrete presenter type the ancestor provides.

## Returns

`T`

The provided presenter.

## Remarks

A component never resolves a presenter it provided itself; it already holds that instance. The
type argument is an unchecked assertion about the ancestor's concrete presenter.

## Throws

Error when called outside a component's `setup` or when no ancestor provided a presenter.
