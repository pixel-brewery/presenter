# Interface: IViewMentionSource

Supplies an active view's loaded resources without fetching new suggestion data.

## Properties

### routePrefix

> `readonly` **routePrefix**: `string`

Route path that owns the source, including any nested routes.

***

### viewKey

> `readonly` **viewKey**: `string`

Stable application-owned key identifying the contributing view.

## Methods

### items()

> **items**(): readonly [`IViewMentionOption`](IViewMentionOption.md)[]

Returns the resources currently loaded by the view.

#### Returns

readonly [`IViewMentionOption`](IViewMentionOption.md)[]

The current resource projection.
