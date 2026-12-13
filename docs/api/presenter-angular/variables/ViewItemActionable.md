# Variable: ViewItemActionable

> `const` **ViewItemActionable**: \<`T`\>(`base`) => [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IViewItemActionable`](../interfaces/IViewItemActionable.md)\>

Adds only generic, registry-backed item actions to a mentionable presenter.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<[`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md), [`IMentionable`](../interfaces/IMentionable.md)\>

Presenter constructor that supplies the current view items.

## Parameters

### base

`T`

Presenter constructor to extend.

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IViewItemActionable`](../interfaces/IViewItemActionable.md)\>

A presenter constructor with contextual actions.

## Remarks

The registry and Angular's `ErrorHandler` are injected while the presenter is constructed; an
action that throws is reported to the `ErrorHandler`.
