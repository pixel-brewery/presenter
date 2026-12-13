# Function: useViewPresenterContext()

> **useViewPresenterContext**\<`TPresenter`\>(): `TPresenter`

Reads the presenter shared by the nearest [ViewPresenterProvider](ViewPresenterProvider.md).

## Type Parameters

### TPresenter

`TPresenter` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md) = [`IViewPresenter`](../interfaces/IViewPresenter.md)

The presenter type provided by the enclosing View.

## Returns

`TPresenter`

The provided presenter.

## Remarks

The type argument is not checked at runtime; it names the presenter type the enclosing View
provides, as `inject(VIEW_PRESENTER)` does in the Angular adapter.

## Throws

Error when no [ViewPresenterProvider](ViewPresenterProvider.md) encloses the calling component.
