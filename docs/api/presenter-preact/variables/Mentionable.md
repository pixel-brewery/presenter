# Variable: Mentionable

> `const` **Mentionable**: \<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

Registers a presenter's mention source with [viewMentionRegistry](viewMentionRegistry.md) for the duration of its
initialized lifecycle.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

## Remarks

The presenter implements `getViewMentionSource()`; `initialize()` registers the source and
`dispose()` releases it.

## Example

```typescript
class OrdersViewPresenter extends Mentionable(ViewPresenter) {
    public getViewMentionSource(): IViewMentionSource {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => this.orderMentions() };
    }
}
```
