# Interface: IControllerHostRef\<TComponent, TElement\>

Provides the host DOM element and the original Angular environment context to a component controller.

## Type Parameters

### TComponent

`TComponent` *extends* `object`

The concrete component instance type.

### TElement

`TElement` *extends* `HTMLElement` = `HTMLElement`

The concrete host element type.

## Properties

### ~~component~~

> `readonly` **component**: `TComponent`

Legacy environment injector cast to the component type.

#### Deprecated

Resolve scoped collaborators with Angular's `inject()` during construction.

***

### element

> `readonly` **element**: `TElement`

The host DOM element of the component instance.
