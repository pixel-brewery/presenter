# Function: disposeViewPresenter()

> **disposeViewPresenter**(`presenter`): `void`

Runs managed teardown once across the View and the presenter's owning scope.

## Parameters

### presenter

[`IViewPresenter`](../interfaces/IViewPresenter.md)

The presenter to dispose.

## Returns

`void`

## Remarks

Adapters call this from the destruction hook of the scope that created the presenter. A presenter
that is already disposed or disposing is left untouched, so View and scope teardown never dispose
twice.
