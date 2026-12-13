# Type Alias: LoadingRefSource

> **LoadingRefSource** = [`LoadingRef`](LoadingRef.md) \| \{ `loadingRef`: [`LoadingRef`](LoadingRef.md); \}

Where an asynchronous command reports its loading state: a [LoadingRef](LoadingRef.md) itself or an owner that
exposes one. Inside a presenter pass its protected `loadingRef`: `asyncCommand(handler, gate, this.loadingRef)`.

## Union Members

[`LoadingRef`](LoadingRef.md)

***

### Type Literal

\{ `loadingRef`: [`LoadingRef`](LoadingRef.md); \}

#### loadingRef

> `readonly` **loadingRef**: [`LoadingRef`](LoadingRef.md)

The loading reference the owner reports through.
