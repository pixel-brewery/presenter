# Type Alias: PresenterControllerFactory\<TPresenterOrController, TController\>

> **PresenterControllerFactory**\<`TPresenterOrController`, `TController`\> = ((`host`) => `TController`) \| (new (`host`) => `TController`)

A class or factory function that produces a presenter controller for a host.

## Type Parameters

### TPresenterOrController

`TPresenterOrController` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md) \| [`IPresenterController`](../interfaces/IPresenterController.md)

The presenter type, or the controller for the one-argument form.

### TController

`TController` *extends* [`IPresenterController`](../interfaces/IPresenterController.md) = `TPresenterOrController` *extends* [`IPresenterController`](../interfaces/IPresenterController.md) ? `TPresenterOrController` : [`IPresenterController`](../interfaces/IPresenterController.md)\<`TPresenterOrController` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md) ? `TPresenterOrController` : [`IViewPresenter`](../interfaces/IViewPresenter.md)\>

The concrete controller type for the two-argument form.

## Remarks

Both `PresenterControllerFactory<Controller>` and the original
`PresenterControllerFactory<Presenter, Controller>` spelling are supported.
