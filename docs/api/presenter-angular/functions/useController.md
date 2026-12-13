# Function: useController()

> **useController**\<`TComponent`, `TElement`, `TController`\>(`controllerType`): `TController`

Creates a controller instance and binds it automatically to the current
component instance lifecycle.

This function must be called within a component class body.
No `new` keyword is required in user code.

Cleanup is guaranteed via `DestroyRef` without patching or forwarding
Angular lifecycle hooks.

## Type Parameters

### TComponent

`TComponent` *extends* `object`

The concrete component instance type.

### TElement

`TElement` *extends* `HTMLElement`

The concrete host element type.

### TController

`TController` *extends* [`IReactiveController`](../interfaces/IReactiveController.md)\<`TComponent`, `TElement`\>

The concrete controller type.

## Parameters

### controllerType

new (`host`) => `TController`

The controller class to instantiate.

## Returns

`TController`

The instantiated controller.

## Example

```ts
export class MyComponent {
    public readonly controller = useController(MyController);
}
```
