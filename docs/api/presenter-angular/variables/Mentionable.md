# Variable: Mentionable

> `const` **Mentionable**: \<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

Registers a presenter's mention source with the root [ViewMentionRegistry](../classes/ViewMentionRegistry.md) for the duration
of its initialized lifecycle.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

The presenter class to extend.

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IMentionable`](../interfaces/IMentionable.md)\>

An abstract class that additionally implements [IMentionable](../interfaces/IMentionable.md).

## Remarks

The registry is injected while the presenter is constructed, so the presenter must be created in an
injection context.
