# Variable: Mentionable

> `const` **Mentionable**: \<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

Registers a presenter's mention source with [viewMentionRegistry](viewMentionRegistry.md) while it is initialized.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

## Remarks

`initialize()` registers the source returned by `getViewMentionSource()`, replacing an earlier
registration; `dispose()` releases it.

## Example

```typescript
class OrderViewPresenter extends Mentionable(ViewPresenter) {
    public getViewMentionSource(): IViewMentionSource | null {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => this.mentions() };
    }
}
```
