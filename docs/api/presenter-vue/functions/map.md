# Function: map()

> **map**\<`T`, `R`\>(`project`): [`SignalOperator`](../type-aliases/SignalOperator.md)\<`T`, `R`\>

Projects the current and subsequent values of a signal subject.

## Type Parameters

### T

`T`

The source value type.

### R

`R`

The projected value type.

## Parameters

### project

(`value`) => `R`

The projection applied to each emission.

## Returns

[`SignalOperator`](../type-aliases/SignalOperator.md)\<`T`, `R`\>

An operator that creates the projected subject.
