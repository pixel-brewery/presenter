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

The registration is replaced on every `initialize()` and released on `dispose()`.

## Example

```typescript
class OrderViewPresenter extends Mentionable(ViewPresenter) {
    public override getViewMentionSource(): IViewMentionSource | null {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => this.mentions() };
    }
}
```
