# Function: pipe()

> **pipe**\<`T`, `R`\>(`input`, ...`operators`): [`SignalSubject`](../classes/SignalSubject.md)\<`R`\>

Applies a sequence of signal operators to a subject.

## Type Parameters

### T

`T`

The source value type.

### R

`R`

The final value type.

## Parameters

### input

[`SignalSubject`](../classes/SignalSubject.md)\<`T`\>

The source subject.

### operators

...[`SignalOperator`](../type-aliases/SignalOperator.md)\<`any`, `any`\>[]

The transformations to apply in order.

## Returns

[`SignalSubject`](../classes/SignalSubject.md)\<`R`\>

The final subject, or the original subject when no operators are supplied.
