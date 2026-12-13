# Integrate Presenter

This guide explains how an application adopts Presenter. It is framework-neutral; the concrete API
of each adapter is documented in its package README (`libs/<package>/README.md`) and in the
generated reference under `docs/api/`.

## Concepts

- **Presenter:** a `ViewPresenter` owns the presentation state and lifecycle of one view:
  `initialize()` and `dispose()`, a balanced loading counter exposed as `isLoading`, an abort signal
  for in-flight work and the subscriptions it tracks. The view renders the presenter's state and
  forwards user intent to its commands; it never constructs the presenter's dependencies itself.
- **Commands:** a command is an executable with a `canExecute` signal. Synchronous, asynchronous
  (`isExecuting`), awaitable and composite commands share that gate, and asynchronous commands can
  report into the presenter's loading state.
- **Behaviors:** composable capabilities layered onto a presenter class: `Closeable`, `Hydratable`,
  `Lockable`, `Pageable`, `Refreshable`, `Trackable`, mentionable and item-actionable behaviors, and
  undo/redo over tracked state.
- **Refs:** `LoadingRef`, `AbortRef`, `DisposableRef`, `InitializableRef` and `LockRef`, the
  structural vocabulary presenters, behaviors and commands share.
- **Trackable signals:** signals with bounded undo/redo history, plus `SignalSubject`, `pipe` and
  `map` for observation and derived state.
- **Reactivity port:** `presenter-core` creates all state through `IReactivity`. The adapter supplies
  its framework's native signals, so templates and effects track presenter state directly.

## Choose one adapter

An application depends on exactly one adapter package for its UI framework. The adapter binds its
reactivity, ties presenters to the framework's lifecycle, composes the DOM command binding of
`presenter-browser` and re-exports the portable contracts of `presenter-core`. Import presenters,
commands and behaviors from the adapter rather than from `presenter-core` directly.

| Framework | Package                            | Reactivity source                    |
| --------- | ---------------------------------- | ------------------------------------ |
| Angular   | `@pixel-brewery/presenter-angular` | Angular signals                      |
| React     | `@pixel-brewery/presenter-react`   | Preact Signals (`presenter-signals`) |
| Preact    | `@pixel-brewery/presenter-preact`  | Preact Signals (`presenter-signals`) |
| Vue       | `@pixel-brewery/presenter-vue`     | Vue reactivity                       |
| Svelte    | `@pixel-brewery/presenter-svelte`  | Preact Signals (`presenter-signals`) |

Only one adapter may register its signal types through the `IReactiveTypes` augmentation in a
TypeScript program, so do not combine two adapters in one compilation.

## Installation

The packages are not yet published; publication is an owner-controlled step. Once available, they
are served from GitHub Packages under the `@pixel-brewery` scope. Configure the scope for
`https://npm.pkg.github.com` and supply a package-readable token through the calling environment.
Never commit a token value. For Yarn:

```yaml
npmScopes:
    pixel-brewery:
        npmRegistryServer: 'https://npm.pkg.github.com'
        npmAlwaysAuth: true
        npmAuthToken: '${GITHUB_TOKEN-}'
```

Then add the adapter for your framework, for example:

```sh
yarn add @pixel-brewery/presenter-angular
```

The adapter brings `presenter-core` and its other Presenter dependencies. Install the framework and
`rxjs` peers the adapter declares.

## Angular

`presenter-angular` creates presenter state with Angular signals (`angularReactivity`) and augments
`IReactiveTypes`, so `canExecute`, `isLoading` and behavior gates are Angular `Signal` types. It
keeps the public API and runtime behavior of `@pixel-brewery/ngpel-mvp`: `ViewPresenter`, `View`,
`VIEW_PRESENTER`, `provideViewPresenter`, `command`, `asyncCommand`, `asyncAwaitCommand`,
`compositeCommand`, `trackableSignal`, `withUndoRedo`, the behaviors, controllers and registries
keep their names.

The command directive is `CommandDirective` with the selector `[presenterCommand]`:

```html
<button type="button" [presenterCommand]="{ click: presenter.save }">Save</button>
```

Its inputs are `presenterCommandParameter`, `presenterCommandParameterFromEvent`,
`presenterCommandPreventDefault` and `presenterCommandStopPropagation`, and it is exported as
`presenterCommand`. Applications migrating from ngpel-mvp rename the former `ngpCommand` bindings;
the [implementation plan](../plans/presenter.md#compatibility-contract-with-ngpel-mvp) lists the
complete mapping.

## React

`presenter-react` uses the Preact Signals reactivity of `presenter-signals` and bridges it to
React's render cycle and component lifecycle. Its hooks and DOM command binding are documented in
its package README.

## Preact

`presenter-preact` uses the Preact Signals reactivity of `presenter-signals`, which Preact
components track natively. Its lifecycle integration and DOM command binding are documented in its
package README.

## Vue

`presenter-vue` creates presenter state with Vue reactivity (`vueReactivity`): signals read a
`shallowRef` or a Vue `computed`, so templates, `computed`, `watch` and `watchEffect` track
presenter state. Its lifecycle integration and DOM command binding are documented in its package
README.

## Svelte

`presenter-svelte` uses the Preact Signals reactivity of `presenter-signals` and bridges it to
Svelte's rendering. Its lifecycle integration and DOM command binding are documented in its package
README.

## Application responsibilities

Presenter supplies the pattern, not the product. Presenters, their service calls, permissions,
validation and every view template stay in the application. Keep a presenter free of DOM access;
let the adapter's command binding attach events and reflect the disabled state of a `click` host
whose command cannot execute.
