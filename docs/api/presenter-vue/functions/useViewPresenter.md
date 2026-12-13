# Function: useViewPresenter()

> **useViewPresenter**\<`T`\>(`factory`): `T`

Creates the presenter of a View component and binds it to the component's lifecycle.

## Type Parameters

### T

`T` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The concrete presenter type.

## Parameters

### factory

() => `T`

Creates the presenter, for example `() => new OrderViewPresenter(api)`.

## Returns

`T`

The presenter owned by the current component.

## Remarks

The factory runs once, synchronously, during `setup`. The presenter is provided to descendants
([injectViewPresenter](injectViewPresenter.md)), initialized in `onMounted` and disposed through
`disposeViewPresenter` when the component's effect scope stops on unmount, which also covers a
component that unmounts before it mounted. Disposal runs at most once, even when the View or a
behavior disposed the presenter already.

## Throws

Error when called outside a component's `setup`.

## Example

```typescript
const OrderView = defineComponent({
    setup() {
        const presenter = useViewPresenter(() => new OrderViewPresenter());

        return { presenter };
    },
});
```
