# Variable: angularReactivity

> `const` **angularReactivity**: [`IReactivity`](../interfaces/IReactivity.md)

[IReactivity](../interfaces/IReactivity.md) backed by Angular signals.

## Remarks

Presenters, commands and behaviors created through this reactivity hold native Angular signals, so
templates, `computed`, `effect` and `afterRenderEffect` track them without a bridge. Angular signals
need no injection context, so presenter state can be created anywhere.
