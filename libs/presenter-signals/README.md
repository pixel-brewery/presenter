# @pixel-brewery/presenter-signals

`preactReactivity` implements the Presenter `IReactivity` port on `@preact/signals-core`. Every signal
is a function that reads the underlying Preact signal, so Preact `effect`, `computed` and components
rendered with `@preact/signals` track presenter state. The React, Preact and Svelte adapters share
this reactivity and bridge it to their render cycle. `toPreactSignal(signal)` returns the Preact signal
behind a presenter signal.
