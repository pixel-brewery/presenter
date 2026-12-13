# Interface: IHydratable

Contract of the Hydratable presenter behavior: the one-time load that has to finish before the
View can show anything, kept apart from the ongoing loading state.

## Properties

### isHydrating

> `readonly` **isHydrating**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether the presenter is still loading the data required for its initial presentation.

## Methods

### onHydrate()

> **onHydrate**(): [`HydrationOperation`](../type-aliases/HydrationOperation.md)

Creates the initial hydration operation. Override in presenters that need asynchronous
initial data.

#### Returns

[`HydrationOperation`](../type-aliases/HydrationOperation.md)

The hydration operation, or `undefined` when no initial data is required.

#### Remarks

Public because TypeScript mixins cannot declare protected extension points. It is a subclass
extension point — do not call it from a template.

***

### onHydrationError()

> **onHydrationError**(`error`): `void`

Handles a hydration error the operation did not handle itself. Override when the presenter
has domain-specific recovery; the default rethrows.

#### Parameters

##### error

`unknown`

The unhandled hydration error.

#### Returns

`void`
