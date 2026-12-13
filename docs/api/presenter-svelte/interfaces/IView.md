# Interface: IView\<TPresenter\>

Contract of the View half of the Model-View-Presenter triad: it exposes exactly one presenter to
its template and owns that presenter's lifecycle.

## Type Parameters

### TPresenter

`TPresenter` *extends* [`IViewPresenter`](IViewPresenter.md)

The concrete presenter the View provides.

## Properties

### presenter

> `readonly` **presenter**: `TPresenter`

The presenter backing this view.
