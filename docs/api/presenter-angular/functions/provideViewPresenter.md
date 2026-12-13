# Function: provideViewPresenter()

> **provideViewPresenter**(`presenter`): `Provider`[]

Binds a concrete presenter to [VIEW\_PRESENTER](../variables/VIEW_PRESENTER.md) for one View.

## Parameters

### presenter

`Type`\<[`IViewPresenter`](../interfaces/IViewPresenter.md)\>

The presenter type instantiated for the View.

## Returns

`Provider`[]

The providers to place on the View component.

## Remarks

Belongs in the `providers` of the component that extends [View](../classes/View.md), so every instance of that
component owns its presenter and disposes it with its own injector. The presenter type must carry
its own `@Injectable()`; Angular refuses to instantiate a class that only inherits the decorator.

## Example

```typescript
@Component({ selector: 'app-orders', template: '', providers: [provideViewPresenter(OrderViewPresenter)] })
class OrderView extends View<OrderViewPresenter> {}
```
