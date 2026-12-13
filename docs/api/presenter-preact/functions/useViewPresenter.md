# Function: useViewPresenter()

> **useViewPresenter**\<`TPresenter`\>(`factory`): `TPresenter`

Creates the presenter of a View component once per component instance and drives its lifecycle:
`initialize()` on mount and `disposeViewPresenter()` on unmount.

## Type Parameters

### TPresenter

`TPresenter` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The concrete presenter type.

## Parameters

### factory

() => `TPresenter`

Creates a new, uninitialized presenter.

## Returns

`TPresenter`

The presenter currently owned by the component.

## Remarks

A disposed presenter cannot be initialized again, because it aborted its work and released its
subscriptions. When the mount effect runs again after its cleanup (for example under hot module
replacement or a React-compatible StrictMode through `preact/compat`), the hook therefore creates a
fresh presenter with the latest `factory`, initializes it and re-renders the component with it.
The factory runs during render, so it must be free of side effects. Start work in `initialize()`.

## Example

```typescript
const presenter = useViewPresenter(() => new CounterViewPresenter());
```
