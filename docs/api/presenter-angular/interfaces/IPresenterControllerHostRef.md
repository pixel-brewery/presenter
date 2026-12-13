# Interface: IPresenterControllerHostRef\<TPresenter\>

What a presenter controller is handed about the presenter that owns it.

The controller is created while the presenter's own fields are still initializing, so no
presenter instance exists yet to hand over. What does exist is the presenter's injector, which is
everything a controller needs: it resolves collaborators and it is the scope the controller's own
lifetime is bound to.

## Type Parameters

### TPresenter

`TPresenter` *extends* [`IViewPresenter`](IViewPresenter.md) = [`IViewPresenter`](IViewPresenter.md)

The legacy presenter type used by existing controllers.

## Properties

### injector

> `readonly` **injector**: `Injector`

The injector of the owning presenter.

***

### ~~presenter~~

> `readonly` **presenter**: `TPresenter`

The legacy controller context, retained for source and runtime compatibility.

#### Remarks

This compatibility alias holds the surrounding Angular environment injector cast to the
presenter type. The scoped injector is available through [injector](#injector).

#### Deprecated

Resolve collaborators through `injector` or Angular's `inject()` instead.
