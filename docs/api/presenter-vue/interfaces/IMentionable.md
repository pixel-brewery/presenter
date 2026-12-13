# Interface: IMentionable

Contract for a presenter that offers its loaded resources as context-aware mentions.

## Methods

### getViewMentionSource()

> **getViewMentionSource**(): [`IViewMentionSource`](IViewMentionSource.md) \| `null`

Creates the source of mention options for the current view.

#### Returns

[`IViewMentionSource`](IViewMentionSource.md) \| `null`

The source to register, or `null` when this presenter contributes no resources.
