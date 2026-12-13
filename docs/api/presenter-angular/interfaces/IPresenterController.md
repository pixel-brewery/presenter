# Interface: IPresenterController\<TPresenter\>

A reusable, behavior-only unit hosted by a [ViewPresenter](../classes/ViewPresenter.md).

A presenter controller is not a service and not a binding abstraction: it encapsulates one
feature's behavior and its lifecycle inside the presenter's scope. Unlike an
[IReactiveController](IReactiveController.md), which is hosted by a component and reaches the DOM, a presenter
controller works purely in the presenter's domain.

Create one through `usePresenterController`, which binds it to the presenter's lifetime.

## Type Parameters

### TPresenter

`TPresenter` *extends* [`IViewPresenter`](IViewPresenter.md) = [`IViewPresenter`](IViewPresenter.md)

The legacy presenter type used by the controller host.

## Properties

### host

> `readonly` **host**: [`IPresenterControllerHostRef`](IPresenterControllerHostRef.md)\<`TPresenter`\>

The presenter that owns the controller.

## Methods

### presenterConnected()?

> `optional` **presenterConnected**(): `void`

Called once, immediately after the controller was created in the presenter's injection
context.

#### Returns

`void`

***

### presenterDisconnected()?

> `optional` **presenterDisconnected**(): `void`

Called once, while the owning presenter is disposed.

#### Returns

`void`
