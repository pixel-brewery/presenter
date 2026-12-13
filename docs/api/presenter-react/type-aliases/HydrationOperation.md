# Type Alias: HydrationOperation

> **HydrationOperation** = `Observable`\<`unknown`\> \| `Promise`\<`unknown`\> \| `undefined`

What a presenter may return from `onHydrate()`: a stream, a promise, or `undefined` when the
initial presentation needs no asynchronous data.
