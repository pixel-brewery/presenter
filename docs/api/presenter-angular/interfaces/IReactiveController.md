# Interface: IReactiveController\<TComponent, TElement\>

Represents a reusable, behavior-only unit hosted by an Angular component.

A reactive controller is not a service and not a binding abstraction.
Its sole responsibility is to encapsulate feature-specific behavior
and lifecycle-related logic.

Controllers are created via [useController](../functions/useController.md) and are automatically
connected to the hosting component's lifetime.

## Type Parameters

### TComponent

`TComponent` *extends* `object` = `object`

The concrete component instance type.

### TElement

`TElement` *extends* `HTMLElement` = `HTMLElement`

The concrete host element type.

## Properties

### host

> `readonly` **host**: [`IControllerHostRef`](IControllerHostRef.md)\<`TComponent`, `TElement`\>

Provides access to the owning component instance and host element.

## Methods

### hostConnected()?

> `optional` **hostConnected**(): `void`

Called once when the controller is connected to the host component.

#### Returns

`void`

***

### hostDisconnected()?

> `optional` **hostDisconnected**(): `void`

Called once when the host component is destroyed.

#### Returns

`void`
