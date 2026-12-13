# Class: ViewMentionRegistry

Tracks active presenter contributions and selects mentions for the current route.

## Remarks

The registry reads the current path through the reader it receives, so each adapter supplies its
router or the browser location. A query string in the path is ignored.

## Implements

- [`IViewMentionRegistry`](../interfaces/IViewMentionRegistry.md)

## Constructors

### Constructor

> **new ViewMentionRegistry**(`readPath`): `ViewMentionRegistry`

Constructs a new instance of the `ViewMentionRegistry` class.

#### Parameters

##### readPath

() => `string`

Reads the current route path; a trailing query string is ignored.

#### Returns

`ViewMentionRegistry`

## Accessors

### activeViewKey

#### Get Signature

> **get** **activeViewKey**(): `string` \| `null`

Key of the most recently registered source matching the current route.

##### Returns

`string` \| `null`

Key of the most recently registered source matching the current route.

#### Implementation of

[`IViewMentionRegistry`](../interfaces/IViewMentionRegistry.md).[`activeViewKey`](../interfaces/IViewMentionRegistry.md#activeviewkey)

## Methods

### items()

> **items**(`query`): readonly [`IViewMentionOption`](../interfaces/IViewMentionOption.md)[]

Returns up to fifty current items whose labels contain the query, ignoring case.

#### Parameters

##### query

`string`

The label fragment to match.

#### Returns

readonly [`IViewMentionOption`](../interfaces/IViewMentionOption.md)[]

Matching resources from the source selected for the current route.

#### Implementation of

[`IViewMentionRegistry`](../interfaces/IViewMentionRegistry.md).[`items`](../interfaces/IViewMentionRegistry.md#items)

***

### register()

> **register**(`source`): () => `void`

Registers a source until its presenter releases it.

#### Parameters

##### source

[`IViewMentionSource`](../interfaces/IViewMentionSource.md)

The presenter-owned source to register.

#### Returns

A callback that releases the registration.

() => `void`

#### Implementation of

[`IViewMentionRegistry`](../interfaces/IViewMentionRegistry.md).[`register`](../interfaces/IViewMentionRegistry.md#register)
