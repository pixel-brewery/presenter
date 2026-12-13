# Interface: IViewMentionRegistry

Tracks the mention sources of active presenters and selects the one for the current route.

## Properties

### activeViewKey

> `readonly` **activeViewKey**: `string` \| `null`

Key of the most recently registered source matching the current route.

## Methods

### items()

> **items**(`query`): readonly [`IViewMentionOption`](IViewMentionOption.md)[]

Returns up to fifty current items whose labels contain the query, ignoring case.

#### Parameters

##### query

`string`

The label fragment to match.

#### Returns

readonly [`IViewMentionOption`](IViewMentionOption.md)[]

Matching resources from the source selected for the current route.

***

### register()

> **register**(`source`): () => `void`

Registers a source until its presenter releases it.

#### Parameters

##### source

[`IViewMentionSource`](IViewMentionSource.md)

The presenter-owned source to register.

#### Returns

A callback that releases the registration.

() => `void`
