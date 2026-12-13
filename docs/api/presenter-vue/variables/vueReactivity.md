# Variable: vueReactivity

> `const` **vueReactivity**: [`IReactivity`](../interfaces/IReactivity.md)

[IReactivity](../interfaces/IReactivity.md) backed by Vue's own reactivity system.

## Remarks

A writable signal is a function that reads `.value` of a `shallowRef`; a computed signal reads a
Vue `computed`. Calling either inside a template, `computed`, `watch` or `watchEffect` therefore
registers a native Vue dependency, so `presenter.isLoading()` in a template re-renders the
component without a bridge.

Values are stored shallowly and never converted to reactive proxies, which matches the
replace-on-write semantics of signals. Writes compare with `Object.is` against an untracked copy
of the current value, so `set` and `update` never register a dependency in the effect that calls
them. Computed signals evaluate lazily and propagate only changed values (`Object.is`). `set`,
`update` and `asReadonly` are configurable, non-enumerable own properties, so decorators such as
`createTrackableSignal` can replace them.
