# Testing

Presenter tests are Vitest suites that verify observable behavior: command gating, presenter
lifecycle, behavior composition, framework integration and DOM binding cleanup. Where a package's
runner configuration is not yet written, this guide states the contract it must follow.

## Commands

```sh
yarn nx run presenter-core:test
yarn test
yarn nx run nx-tasks:test
yarn verify
```

Run the focused target of the changed package first, then `yarn test` for every package and
`yarn verify` before handoff. The `test` target depends on the package's `build`, so it resolves
workspace dependencies from their built output, exactly as consumers do. Run one heavy command at a
time.

## Ownership and naming

Every spec sits beside its production owner and uses the owner's exact basename with only `.spec`
inserted: `createCommand.ts` is tested in `createCommand.spec.ts`, `CommandDirective.ts` in
`CommandDirective.spec.ts`. Removing `.spec` must identify an existing production file. Additional
scenarios become `describe` blocks in the owner's suite; behavior spanning several files is tested
at its coordinating owner or distributed across the real owners.

There are no separate test directories (`tests/`, `test/`, `__tests__/`), no scenario-named spec
files and no harness classes that wrap presenters, directives, framework internals or test setup.
Typed test data and small helpers are ordinary modules beside the spec that needs them; a test-only
module that ships in a package directory is excluded from the published files, as
`presenter-core` does for its test reactivity.

## Runner configuration

Each package has one `vitest.config.ts` that includes `src/**/*.spec.ts` and is run through its Nx
`test` target, never by invoking Vitest directly from the workspace root.

| Package                                                                    | Environment | Setup                                                                     |
| -------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------- |
| `presenter-core`, `presenter-signals`                                      | `node`      | None; core suites run against a test implementation of `IReactivity`      |
| `presenter-browser`                                                        | `jsdom`     | None                                                                      |
| `presenter-angular`                                                        | `jsdom`     | `test-setup.ts` initializes the JIT `TestBed` with `BrowserTestingModule` |
| `presenter-react`, `presenter-preact`, `presenter-vue`, `presenter-svelte` | `jsdom`     | The framework's own test rendering through its public APIs                |

Portable packages must not acquire DOM globals through their runner: a `node` environment keeps
`presenter-core` and `presenter-signals` honest about having no browser dependency.

## What to cover

Name the observable behavior before writing a case. Every adapter covers the parts it owns:

- **Command gating:** `canExecute` blocks execution, reacts to its source signals and disables a
  `click` host that cannot execute.
- **Asynchronous execution and loading balance:** in-flight protection, `isExecuting`, one enter
  against one leave of the loading counter, failure and abort paths, and Observables that count
  only while subscribed.
- **Behavior composition:** `Closeable`, `Hydratable`, `Lockable`, `Pageable`, `Refreshable`,
  `Trackable`, mentionable and item-actionable behaviors alone and stacked, including their gates.
- **Initialization and disposal:** `initialize()` and `dispose()` ordering, idempotent disposal,
  subscription release and abort of in-flight work.
- **Undo and redo:** trackable signal history bounds, undo/redo commands and their gating.
- **Framework lifecycle:** the framework scope creates, provides and disposes the presenter, and
  native templates, components and effects track presenter state.
- **DOM binding cleanup:** listeners attach per bound event, rebinding replaces them, destruction
  removes them, parameter resolution follows its documented order, `preventDefault` and
  `stopPropagation` defaults apply and modifier events are rejected.

Use `vi` spies, mocks and fake timers deterministically and restore them, including Angular
`TestBed` state, between tests.

## Compatibility evidence

`presenter-angular` carries the complete ngpel-mvp spec suite, ported beside the matching
production owners. The ported cases keep their assertions; the only edits are the recorded
`presenterCommand` directive names and the `PRESENTER_VIEW_PRESENTER` token description listed in
the [implementation plan](../plans/presenter.md#compatibility-contract-with-ngpel-mvp). A failing
ported case is a compatibility defect, not a test to adapt.

## Repository tooling

The executors of the `tools/nx-plugins/nx-tasks` plugin have colocated specs that run with
`yarn nx run nx-tasks:test`. They cover the documented failure modes of each executor, for example
API documentation drift, undocumented exports, source-convention violations and packed-package
export mismatches, using temporary directories rather than the checkout.
