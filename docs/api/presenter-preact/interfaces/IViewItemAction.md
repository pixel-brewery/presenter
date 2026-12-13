# Interface: IViewItemAction

A feature-owned action for an item supplied by the current view.

## Properties

### choices?

> `readonly` `optional` **choices?**: [`IReadonlySignal`](IReadonlySignal.md)\<readonly [`IViewItemActionChoice`](IViewItemActionChoice.md)[]\>

Optional dynamic choices; when present, an execution must name one enabled choice.

***

### descriptionKey?

> `readonly` `optional` **descriptionKey?**: `string`

Optional translation key of a longer description.

***

### iconName

> `readonly` **iconName**: `string`

Name of the icon shown with the action.

***

### id

> `readonly` **id**: `string`

Stable, unique identifier of the action.

***

### isAvailable

> `readonly` **isAvailable**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether the action is currently offered.

***

### labelKey

> `readonly` **labelKey**: `string`

Translation key of the action label.

***

### order

> `readonly` **order**: `number`

Menu position; lower values come first, ties are ordered by `id`.

## Methods

### execute()

> **execute**(`resource`, `choiceId?`): `void` \| `Promise`\<`void`\>

Runs the action for one view item.

#### Parameters

##### resource

[`IViewMentionOption`](IViewMentionOption.md)

The view item the action applies to.

##### choiceId?

`string`

The selected choice, when the action offers choices.

#### Returns

`void` \| `Promise`\<`void`\>

Nothing, or a promise that settles when the action completes.

***

### open()?

> `optional` **open**(): `void`

Optional hook that runs when the action menu entry is opened.

#### Returns

`void`

***

### prefetch()?

> `optional` **prefetch**(): `void`

Optional hook that warms caches after the owning presenter initializes.

#### Returns

`void`
