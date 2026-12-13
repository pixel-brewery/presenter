# Function: useViewPresenter()

> **useViewPresenter**\<`T`\>(`factory`): `T`

Creates the view presenter of the current component and binds it to the component's lifecycle.

## Type Parameters

### T

`T` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The presenter type.

## Parameters

### factory

() => `T`

Creates the presenter owned by this component instance.

## Returns

`T`

The presenter.

## Remarks

Call it during component initialization. The factory runs once, outside Svelte's dependency
tracking. The presenter is provided to descendants through [getViewPresenter](getViewPresenter.md), initialized
when the component mounts and disposed through `disposeViewPresenter` when it is destroyed, so a
presenter that was already disposed is left untouched. During server rendering the presenter is
never initialized.

## Throws

Error from Svelte when called outside component initialization.

## Example

```svelte
<script lang="ts">
    const presenter = useViewPresenter(() => new OrderViewPresenter());
</script>

{#if presenter.isLoading()}<progress></progress>{/if}
```
