# Function: Trackable()

> **Trackable**\<`T`\>(`base`): [`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`ITrackable`](../interfaces/ITrackable.md)\>

Adds undo and redo commands for a model configured through `withUndoRedo`.

## Type Parameters

### T

`T` *extends* [`PresenterBehaviorBase`](../type-aliases/PresenterBehaviorBase.md)

## Parameters

### base

`T`

The presenter class to extend.

## Returns

[`PresenterBehaviorReturn`](../type-aliases/PresenterBehaviorReturn.md)\<`T`, [`ITrackable`](../interfaces/ITrackable.md)\>

An abstract class that additionally implements [ITrackable](../interfaces/ITrackable.md).

## Remarks

The factory owns the model and commands; this mixin exposes them to the View and clears the
history when its presenter is disposed.
