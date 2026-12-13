# Presenter implementation plan

**Status:** In progress. The package family, the reactivity port and the Angular compatibility
contract are accepted; `presenter-core`, `presenter-browser`, `presenter-signals`,
`presenter-angular` and the reactivity of `presenter-vue` have sources in the checkout. The React,
Preact and Svelte adapters, the repository tooling plugin and the first application migration
are proposed work. No package is published.

## Goal

Pixel Brewery Presenter extracts the Model-View-Presenter runtime of `@pixel-brewery/ngpel-mvp`
into a framework-neutral package family. Presenters, commands, behaviors, refs and trackable
signals are written once against a reactivity port. Each framework adapter binds its native
reactivity to that port, so templates, components and effects track presenter state without a
bridge. Angular applications keep the exact ngpel-mvp API and behavior.

## Package family

| Package             | Owns                                                                                                                                                                                                                                                                                                                           | Depends on                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| `presenter-core`    | `ViewPresenter`, commands (`createCommand`, `createAsyncCommand`, `createAsyncAwaitCommand`, `createCompositeCommand`), refs, behaviors (`Closeable`, `Hydratable`, `Lockable`, `Pageable`, `Refreshable`, `Trackable`, mentionable, undo/redo), trackable signals, mention and item-action registries, the `IReactivity` port | `rxjs` (peer)                                                  |
| `presenter-browser` | DOM command binding (`CommandBinding`): event listeners, parameter resolution, `preventDefault`, `stopPropagation`, disabled-state reflection; browser location reading                                                                                                                                                        | `presenter-core`                                               |
| `presenter-signals` | Preact Signals implementation of the port (`preactReactivity`, `toPreactSignal`) shared by React, Preact and Svelte                                                                                                                                                                                                            | `presenter-core`, `@preact/signals-core`                       |
| `presenter-angular` | Angular signals (`angularReactivity`), `View`, `ViewPresenter`, `VIEW_PRESENTER`, `provideViewPresenter`, the `presenterCommand` directive, controllers and the complete ngpel-mvp surface                                                                                                                                     | `presenter-core`, `presenter-browser`, Angular, `rxjs` (peers) |
| `presenter-react`   | React lifecycle and render bridge for presenters and DOM command binding                                                                                                                                                                                                                                                       | `presenter-core`, `presenter-browser`, `presenter-signals`     |
| `presenter-preact`  | Preact lifecycle and render bridge for presenters and DOM command binding                                                                                                                                                                                                                                                      | `presenter-core`, `presenter-browser`, `presenter-signals`     |
| `presenter-vue`     | Vue reactivity (`vueReactivity`), Vue lifecycle and DOM command binding                                                                                                                                                                                                                                                        | `presenter-core`, `presenter-browser`, Vue, `rxjs` (peers)     |
| `presenter-svelte`  | Svelte lifecycle and DOM command binding                                                                                                                                                                                                                                                                                       | `presenter-core`, `presenter-browser`, `presenter-signals`     |

Dependencies point inward. `presenter-core` imports no browser global, UI framework or framework
reactivity; it programs against `IReactivity` and `rxjs` only. `presenter-browser` is the single
owner of DOM event and disabled-state binding; framework directives, actions, attachments and hooks
compose `CommandBinding` instead of reimplementing it. Adapters re-export the portable contracts so
an application imports one adapter package. The concrete API of each adapter is documented in its
package README (`libs/<package>/README.md`) and in the generated reference under `docs/api/`.

```mermaid
flowchart RL
    Browser[presenter-browser] --> Core[presenter-core]
    Signals[presenter-signals] --> Core
    Angular[presenter-angular] --> Browser
    Vue[presenter-vue] --> Browser
    React[presenter-react] --> Signals
    React --> Browser
    Preact[presenter-preact] --> Signals
    Preact --> Browser
    Svelte[presenter-svelte] --> Signals
    Svelte --> Browser
```

Arrows point from a dependent package to its dependency.

## Reactivity port

`IReactivity` is the port through which the portable runtime creates reactive state. It has three
members: `signal(initialValue)`, `computed(computation)` and `isWritableSignal(value)`.
Implementations use `Object.is` equality for writable and computed signals, evaluate computed
signals lazily and keep reads synchronous. `ViewPresenter` and every command factory receive the
reactivity explicitly; adapters bind their reactivity once, for example `command(execute,
canExecute)` in Angular delegates to `createCommand(angularReactivity, execute, canExecute)`.

The portable signal types `ReadonlySignal<T>` and `WritableSignal<T>` resolve through the
`IReactiveTypes` augmentation interface. Without an augmentation they are the callable
`IReadonlySignal<T>` and `IWritableSignal<T>` contracts. An adapter describes its native signal
types with an `ISignalKind` (`readonlySignal: Signal<this['value']>`) and registers it as
`IReactiveTypes.signalKind` through module augmentation. `presenter-angular` registers
`IAngularSignalKind`, so `Command.canExecute`, `IViewPresenter.isLoading` and behavior gates are
Angular `Signal` and `WritableSignal` types and remain assignable to Angular APIs. Only one adapter
may augment `IReactiveTypes` in a TypeScript program.

| Adapter             | Reactivity source                                             |
| ------------------- | ------------------------------------------------------------- |
| `presenter-angular` | Angular `signal`, `computed`, `isWritableSignal`              |
| `presenter-vue`     | Vue `shallowRef` and `computed`                               |
| `presenter-react`   | Preact Signals through `presenter-signals`, bridged to render |
| `presenter-preact`  | Preact Signals through `presenter-signals`                    |
| `presenter-svelte`  | Preact Signals through `presenter-signals`, bridged to render |

## Compatibility contract with ngpel-mvp

`presenter-angular` keeps the public API names and runtime behavior of `@pixel-brewery/ngpel-mvp`
(last reviewed at `0.0.46`, `libs/mvp` in the ngpel repository). Every export of the ngpel-mvp
entry point remains available from `@pixel-brewery/presenter-angular` under the same name, with
the same signatures, defaults, gating, loading balance, disposal order and error messages. Angular
types stay Angular types through the `IReactiveTypes` augmentation.

The only deliberate change is the prefix of the command directive and the description of the
presenter injection token:

| ngpel-mvp                                           | presenter-angular                                       |
| --------------------------------------------------- | ------------------------------------------------------- |
| Selector `[ngpCommand]`                             | Selector `[presenterCommand]`                           |
| `exportAs: 'ngpCommand'`                            | `exportAs: 'presenterCommand'`                          |
| Input `ngpCommand` (model, `command`)               | Input `presenterCommand` (model, `command`)             |
| Input `ngpCommandParameter`                         | Input `presenterCommandParameter`                       |
| Input `ngpCommandParameterFromEvent`                | Input `presenterCommandParameterFromEvent`              |
| Input `ngpCommandPreventDefault`                    | Input `presenterCommandPreventDefault`                  |
| Input `ngpCommandStopPropagation`                   | Input `presenterCommandStopPropagation`                 |
| `VIEW_PRESENTER` description `NGPEL_VIEW_PRESENTER` | `VIEW_PRESENTER` description `PRESENTER_VIEW_PRESENTER` |

The class name `CommandDirective`, its property names (`command`, `commandParameter`,
`commandParameterFromEvent`, `preventDefault`, `stopPropagation`, `disabled`), the unaliased
`disabled` input, the token name `VIEW_PRESENTER` and the `VIEW_ITEM_ACTIONS` token with its
description are unchanged. Token identity, not its description, decides injection; the description
only appears in diagnostics.

### Acceptance evidence

The full ngpel-mvp spec suite (27 colocated spec files in `libs/mvp/src`) is ported into
`presenter-angular` beside the matching production owners and must pass unchanged except for the
recorded directive and token names. Portable behavior is additionally covered in `presenter-core`
with a test reactivity, and every adapter covers its framework lifecycle and DOM binding cleanup.
See the [testing guide](../development/testing.md).

### Migration path

1. Complete `presenter-angular` and pass the ported suite.
2. Migrate one application from `@pixel-brewery/ngpel-mvp` to `@pixel-brewery/presenter-angular`:
   replace imports, rename `ngpCommand*` template bindings and `#x="ngpCommand"` references to the
   `presenterCommand` names, and verify the application's own tests.
3. Migrate further applications only after the first one is verified.
4. Remove or deprecate `@pixel-brewery/ngpel-mvp` in ngpel only on an explicit request by the owner.
   No agent changes the ngpel repository as part of this plan.

## Repository tooling

Repository tooling lives in the Nx plugin `tools/nx-plugins/nx-tasks`. Each executor is registered
in its `executors.json` and keeps schema, typed options and implementation together under
`src/executors/<capability>`. There are no standalone repository scripts.

| Executor             | Commands                                | Responsibility                                                                              |
| -------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| `api-docs`           | `yarn docs`, `yarn docs:check`          | Generates and verifies the TypeDoc reference ([guide](../development/api-documentation.md)) |
| `source-conventions` | `yarn source:check`                     | Checks folder casing, interface and abstract placement, import regions and TSDoc form       |
| `packed-packages`    | `yarn packages:check`                   | Packs every package and verifies exports and declarations in an isolated consumer           |
| `agents`             | `yarn agents:sync`, `yarn agents:check` | Projects canonical agent instructions, roles and skills and checks them for drift           |
| `mosaik-mcp`         | `yarn agents:mcp-check`                 | Verifies the locally installed Mosaik MCP server and its tools                              |

`yarn verify` runs the agent checks, source conventions, formatting, build, typecheck, tests,
packed packages and API drift in sequence. Release and package publication workflows are owner-controlled and intentionally absent from the
repository. The project website in `site/` is built by `presenter-site:build` and published to
GitHub Pages by `publish-pages.yml` on pushes to `main`, as in Remote; the workflow only runs in
the public `pixel-brewery/presenter` repository.

## Recorded deviations

Every deliberate behavior or naming change against `@pixel-brewery/ngpel-mvp` is recorded here
with its owner decision and migration note.

| Deviation                                                                                                                                                                    | Decision                                                                | Migration                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Svelte binds commands with the `commandAction` action and `commandAttachment` attachment instead of a `command` action, because `command` is the shared command factory name | Adapter design; owner confirmation pending                              | Svelte is a new adapter without ngpel predecessor                                                 |
| `ViewItemActionable` members and `ViewItemActionRegistry.available` are getters instead of instance fields                                                                   | Implementation detail of the portable core; reading them is unchanged   | None                                                                                              |
| Command directive prefix `ngpCommand` → `presenterCommand`; `VIEW_PRESENTER` description `NGPEL_VIEW_PRESENTER` → `PRESENTER_VIEW_PRESENTER`                                 | Follows the agreed package name `presenter`; owner confirmation pending | Rename template bindings and template references; injection through `VIEW_PRESENTER` is unchanged |
