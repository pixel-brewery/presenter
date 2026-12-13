# Type Alias: TrackableSignalOptions\<T\>

> **TrackableSignalOptions**\<`T`\> = `object`

Configures the retained history of a trackable signal.

## Type Parameters

### T

`T`

The signal value type.

## Properties

### capacity?

> `optional` **capacity?**: `number`

Maximum number of snapshots, including the current snapshot. Defaults to 100.
Finite values are rounded down and clamped to at least one.

***

### shouldRecord?

> `optional` **shouldRecord?**: (`newValue`, `oldValue`) => `boolean`

Decides whether a changed value belongs in history. Skipped values still update the signal.

#### Parameters

##### newValue

`T`

The requested value.

##### oldValue

`T`

The last recorded value.

#### Returns

`boolean`

Whether the new value should be recorded.
