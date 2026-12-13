# Function: readLocationPath()

> **readLocationPath**(): `string`

Reads the path of the current browser location, for a `ViewMentionRegistry` outside a router.

## Returns

`string`

The current `pathname`, or an empty string without a browser location.

## Remarks

Returns an empty string where no `location` global exists, for example during server rendering.
