# Variable: svelteReactivity

> `const` **svelteReactivity**: [`IReactivity`](../interfaces/IReactivity.md)

[IReactivity](../interfaces/IReactivity.md) whose signals are tracked by Svelte 5 runes.

## Remarks

The state lives in `preactReactivity`; every signal additionally registers its reads with
Svelte through `createSubscriber` from `svelte/reactivity`. Reading `presenter.isLoading()` in a
template, `$derived` or `$effect` therefore updates when the value changes, and presenter computeds
and Preact effects keep tracking the same signals. A Svelte subscription exists only while at least
one Svelte reader is alive.

Writable signals are callables with own, configurable, writable and non-enumerable `set`, `update`
and `asReadonly` members, so `createTrackableSignal` can replace `set` and `update` on the signal
itself. Writes use `Object.is` equality and computed signals evaluate lazily. Outside a component
the signals behave like plain Preact-backed signals.
