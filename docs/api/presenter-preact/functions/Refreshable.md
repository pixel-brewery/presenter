# Function: Refreshable()

> **Refreshable**\<`T`\>(`base`): [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IRefreshable`](../interfaces/IRefreshable.md)\>

Adds an explicit refresh command that is disabled while the presenter is loading.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

The presenter class to extend.

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`IRefreshable`](../interfaces/IRefreshable.md)\>

An abstract class that additionally implements [IRefreshable](../interfaces/IRefreshable.md).
