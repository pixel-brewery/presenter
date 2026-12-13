# Interface: ITrackableSignalRecord\<T\>

A retained signal value and the instant when it was recorded.

## Type Parameters

### T

`T`

The recorded value type.

## Properties

### timestamp

> **timestamp**: `number`

The recording time in milliseconds since the Unix epoch.

***

### value

> **value**: `T`

The value at the time of recording.
