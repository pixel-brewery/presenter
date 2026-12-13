# @pixel-brewery/presenter-core

Framework-neutral Model-View-Presenter runtime: the abstract `ViewPresenter`, synchronous and
asynchronous commands, composable presenter behaviors (`Closeable`, `Hydratable`, `Lockable`,
`Pageable`, `Refreshable`, `Trackable`, Mentionable and ViewItemActionable factories), trackable
signals with undo/redo, `SignalSubject` and the mention and item-action registries.

The package owns no reactivity. Every factory and class receives an `IReactivity` port, so presenter
state is created with the native signals of the adapter that constructs it. Applications import an
adapter instead of this package:

| Framework | Package                            | Reactivity                           |
| --------- | ---------------------------------- | ------------------------------------ |
| Angular   | `@pixel-brewery/presenter-angular` | Angular signals                      |
| React     | `@pixel-brewery/presenter-react`   | Preact Signals (`presenter-signals`) |
| Preact    | `@pixel-brewery/presenter-preact`  | Preact Signals (`presenter-signals`) |
| Vue       | `@pixel-brewery/presenter-vue`     | Vue reactivity                       |
| Svelte    | `@pixel-brewery/presenter-svelte`  | Preact Signals bridged to runes      |

The portable signal aliases `ReadonlySignal<T>` and `WritableSignal<T>` resolve to callable
`IReadonlySignal`/`IWritableSignal` contracts. An adapter may register its native types through the
`IReactiveTypes` augmentation point; the Angular adapter does, so every portable contract exposes
Angular's `Signal` and `WritableSignal`. Only one adapter may register a signal kind per TypeScript
program.

`rxjs` is a peer dependency: `ViewPresenter.withLoading` and `Hydratable` accept Observables.
