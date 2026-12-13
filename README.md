<p align="center">
  <img src=".github/assets/project-card.webp" alt="Presenter's vermilion mark of a view frame, a presenter diamond and a model dot on a diagonal, beside an ivory ceramic frame, a vermilion presenter diamond and a frosted glass model sphere in the same order" width="960" />
</p>

# Presenter

**A framework-neutral Model-View-Presenter runtime with Angular, React, Preact, Vue and Svelte adapters.**

Write presenters, commands and behaviors once; each framework tracks their state with its own
signals. Views render and forward intent; presenters own state, lifecycle and commands.

[Website](https://pixel-brewery.github.io/presenter/) · [Why Presenter](#why-presenter-exists) · [Architecture](#architecture) · [Packages](#packages) · [Developer setup](#developer-setup) · [Agent documentation](#documentation-for-your-coding-agent) · [Documentation](docs/README.md) · [Product icon](.github/assets/presenter-icon.png)

> **Status** · Pre-release. The eight packages are at version `0.1.0` in their manifests and are not
> yet published. Publication is an owner-controlled step. The
> [implementation plan](docs/plans/presenter.md) records what is implemented and what is proposed.

## Why Presenter exists

`@pixel-brewery/ngpel-mvp` proved the Model-View-Presenter pattern for Angular: a presenter owns
lifecycle, loading and commands; the view only renders and forwards intent. Nothing in that pattern
is specific to Angular except its signals and dependency injection. Presenter moves the pattern into
a portable core behind a reactivity port, so React, Preact, Vue and Svelte applications use the same
presenters, commands and behaviors.

Angular applications keep the ngpel-mvp API and behavior unchanged. The only deliberate difference
is the `presenterCommand` directive prefix, recorded with its complete mapping in the
[compatibility contract](docs/plans/presenter.md#compatibility-contract-with-ngpel-mvp).

## Architecture

```mermaid
flowchart LR
    Core[presenter-core<br/>presenters, commands, behaviors, IReactivity] --> Browser[presenter-browser<br/>DOM command binding]
    Core --> Signals[presenter-signals<br/>Preact Signals]
    Browser --> Angular[presenter-angular]
    Browser --> Vue[presenter-vue]
    Signals --> React[presenter-react]
    Signals --> Preact[presenter-preact]
    Signals --> Svelte[presenter-svelte]
    Browser --> React
    Browser --> Preact
    Browser --> Svelte
```

Arrows point from a package to the packages built on it.

| Application need                        | Framework boundary                                                 |
| --------------------------------------- | ------------------------------------------------------------------ |
| Presentation state owned outside a view | `ViewPresenter` with initialization, disposal and balanced loading |
| User actions with gates                 | Commands with a `canExecute` signal and asynchronous execution     |
| Reusable capabilities                   | Composable behaviors, refs and trackable signals with undo/redo    |
| Native framework reactivity             | The `IReactivity` port, implemented by each adapter                |
| Events bound to commands                | `presenter-browser` DOM binding, composed by each adapter          |

`presenter-core` imports no browser global, UI framework or framework reactivity. Dependencies point
inward, and each adapter re-exports the portable contracts, so an application imports one adapter.

## Packages

| Package                            | Responsibility                                                                         |
| ---------------------------------- | -------------------------------------------------------------------------------------- |
| `@pixel-brewery/presenter-core`    | Presenters, commands, refs, behaviors, trackable signals, registries and `IReactivity` |
| `@pixel-brewery/presenter-browser` | DOM command binding: listeners, parameters, default and propagation, disabled state    |
| `@pixel-brewery/presenter-signals` | Preact Signals implementation of the reactivity port for React, Preact and Svelte      |
| `@pixel-brewery/presenter-angular` | Angular signals adapter with the ngpel-mvp API and the `presenterCommand` directive    |
| `@pixel-brewery/presenter-react`   | React adapter on Preact Signals                                                        |
| `@pixel-brewery/presenter-preact`  | Preact adapter on Preact Signals                                                       |
| `@pixel-brewery/presenter-vue`     | Vue adapter on Vue reactivity                                                          |
| `@pixel-brewery/presenter-svelte`  | Svelte adapter on Preact Signals                                                       |

Every adapter exports the same factories and base classes (`command`, `asyncCommand`,
`asyncAwaitCommand`, `compositeCommand`, `trackableSignal`, `withUndoRedo`, `ViewPresenter`,
`SignalSubject`, the behaviors and `Mentionable`) bound to its own reactivity, plus the framework
integration:

| Framework | View lifecycle                                                    | Command binding                                        |
| --------- | ----------------------------------------------------------------- | ------------------------------------------------------ |
| Angular   | `View`, `provideViewPresenter`, `VIEW_PRESENTER`                  | `[presenterCommand]` directive                         |
| React     | `useViewPresenter`, `ViewPresenterProvider`, `useSignalValue`     | `useCommand` ref callback                              |
| Preact    | `useViewPresenter`, `ViewPresenterProvider`, `useSignalValue`     | `useCommand` ref callback                              |
| Vue       | `useViewPresenter`, `provideViewPresenter`, `injectViewPresenter` | `v-command` directive with `commandOptions`            |
| Svelte    | `useViewPresenter`, `setViewPresenter`, `getViewPresenter`        | `{@attach commandAttachment()}` or `use:commandAction` |

## Developer setup

Use Node.js 24.15 or later and the pinned Yarn 4.18.1. Supply `GITHUB_TOKEN` through the calling
environment with read access to Pixel Brewery's GitHub Packages registry for the `@pixel-brewery`
development dependencies such as the Mosaik MCP server.

```sh
corepack enable
yarn install --immutable
yarn agents:sync
yarn agents:check
yarn agents:mcp-check
yarn build
yarn test
yarn verify
```

`yarn verify` regenerates the agent projections, the API reference, the project website and the
package manifest, formats the sources, then runs the agent, Mosaik MCP, public-source and CI
automation checks, source conventions, tests, build, ESM exports, typecheck and packed packages.
`yarn verify:ci` is the same run with a formatting check instead of formatting; CI runs it and then
requires an unchanged checkout. `yarn docs:dev` serves the project website locally; GitHub Pages
publishes it from `main`.

## Releases

The eight packages form one fixed Nx release group and share one version and the `v{version}` tag.
A push or merge to `main` starts the release workflow, which versions, verifies and publishes the
next coordinated version through a protected metadata pull request; the first release publishes the
version in the manifests. `yarn release:dry-run` previews the next version and changelog. The
[release guide](docs/guides/releases.md) describes the workflow, its repository prerequisites and
recovery.

## Documentation for your coding agent

Start with [AGENTS.md](AGENTS.md). [Presenter Architect](.agents/skills/presenter-architect/SKILL.md)
applies to every repository task and derives from the pinned Pixel Brewery Architect foundation;
UI and interaction decisions also follow Presenter Designer and the local Mosaik catalog.

Canonical instructions, roles and MCP configuration generate the adapters for supported coding
agents. Run `yarn agents:sync` after changing them and `yarn agents:check` before handoff.

## Documentation and verification

Read the [documentation index](docs/README.md), the [implementation plan](docs/plans/presenter.md),
the [integration guide](docs/guides/integrate-presenter.md), the
[testing guide](docs/development/testing.md) and the
[API documentation guide](docs/development/api-documentation.md). The public TypeScript reference
is generated from declarations and English TSDoc with `yarn docs` and checked with
`yarn docs:check`.

Released under the [MIT License](LICENSE).
