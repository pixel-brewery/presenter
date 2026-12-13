# Abstract Class: View\<TPresenter\>

Base class for the View half of the Model-View-Presenter triad. Components extend it and provide
their concrete presenter through [VIEW\_PRESENTER](../variables/VIEW_PRESENTER.md), usually with `provideViewPresenter()`.

## Remarks

The View owns nothing but the presenter's lifecycle: `ngOnInit` initializes it, `ngOnDestroy`
disposes it. Everything the template binds to lives on `presenter`.

## Example

```typescript
@Component({ selector: 'app-orders', template: '{{ presenter.isLoading() }}', providers: [provideViewPresenter(OrderViewPresenter)] })
class OrderView extends View<OrderViewPresenter> {}
```

## Type Parameters

### TPresenter

`TPresenter` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The concrete presenter provided by the View.

## Implements

- [`IView`](../interfaces/IView.md)\<`TPresenter`\>
- `OnInit`
- `OnDestroy`

## Constructors

### Constructor

> **new View**\<`TPresenter`\>(): `View`\<`TPresenter`\>

#### Returns

`View`\<`TPresenter`\>

## Accessors

### presenter

#### Get Signature

> **get** **presenter**(): `TPresenter`

The presenter backing this view.

##### Returns

`TPresenter`

The presenter backing this view.

#### Implementation of

[`IView`](../interfaces/IView.md).[`presenter`](../interfaces/IView.md#presenter)

## Methods

### dispose()

> **dispose**(): `void`

Disposes the backing presenter. Override to run View-side teardown around it.

#### Returns

`void`

***

### initialize()

> **initialize**(): `void`

Initializes the backing presenter. Override to run View-side setup around it.

#### Returns

`void`

***

### ngOnDestroy()

> **ngOnDestroy**(): `void`

Disposes the presenter when Angular destroys the View.

#### Returns

`void`

#### Implementation of

`OnDestroy.ngOnDestroy`

***

### ngOnInit()

> **ngOnInit**(): `void`

Initializes the presenter when Angular initializes the View.

#### Returns

`void`

#### Implementation of

`OnInit.ngOnInit`
