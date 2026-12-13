# Variable: preactReactivity

> `const` **preactReactivity**: `IReactivity`

`IReactivity` backed by Preact Signals (`@preact/signals-core`).

## Remarks

Every signal is a function that reads `.value` of an underlying Preact signal, so reads inside a
Preact `effect`, `computed` or a component rendered with `@preact/signals` are tracked. React,
Preact and Svelte adapters share this reactivity and bridge it to their render cycle. Writes use
`Object.is` equality and computed signals evaluate lazily.
