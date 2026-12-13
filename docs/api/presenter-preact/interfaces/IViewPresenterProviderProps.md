# Interface: IViewPresenterProviderProps

Properties of [ViewPresenterProvider](../functions/ViewPresenterProvider.md).

## Properties

### children?

> `readonly` `optional` **children?**: `ComponentChildren`

The child Views that read the presenter through [useViewPresenterContext](../functions/useViewPresenterContext.md).

***

### presenter

> `readonly` **presenter**: [`IViewPresenter`](IViewPresenter.md)

The presenter handed to the child Views, usually the result of [useViewPresenter](../functions/useViewPresenter.md).
