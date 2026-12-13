# Function: ViewPresenterProvider()

> **ViewPresenterProvider**(`props`): `ReactElement`

Hands a View's presenter to the child Views rendered inside it.

## Parameters

### props

[`IViewPresenterProviderProps`](../interfaces/IViewPresenterProviderProps.md)

The presenter to share and the child Views.

## Returns

`ReactElement`

The context provider element.

## Remarks

The provider only shares the presenter; the View that created it with [useViewPresenter](useViewPresenter.md)
keeps owning its lifecycle. Child Views read it with [useViewPresenterContext](useViewPresenterContext.md).

## Example

```typescript
createElement(ViewPresenterProvider, { presenter }, createElement(OrderToolbarView));
```
