# Class: ViewMentionRegistry

Tracks active presenter contributions and selects mentions for the current Angular route.

## Extends

- `ViewMentionRegistry`

## Constructors

### Constructor

> **new ViewMentionRegistry**(): `ViewMentionRegistry`

Constructs a new instance of the `ViewMentionRegistry` class.

#### Returns

`ViewMentionRegistry`

#### Overrides

`PortableViewMentionRegistry.constructor`

## Accessors

### activeViewKey

#### Get Signature

> **get** **activeViewKey**(): `string` \| `null`

Key of the most recently registered source matching the current route.

##### Returns

`string` \| `null`

#### Inherited from

`PortableViewMentionRegistry.activeViewKey`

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

#### Inherited from

`PortableViewMentionRegistry.items`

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

#### Inherited from

`PortableViewMentionRegistry.register`
