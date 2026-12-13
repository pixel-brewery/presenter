# @pixel-brewery/presenter-vue

Vue 3 adapter for Pixel Brewery Presenter. Presenters, commands, behaviors and trackable signals run on Vue's own reactivity, so templates, `computed`, `watch` and `watchEffect` track presenter state natively: reading `presenter.isLoading()` in a template re-renders the component.

The public names match the Angular adapter (`ViewPresenter`, `command`, `asyncCommand`, `asyncAwaitCommand`, `compositeCommand`, `trackableSignal`, `withUndoRedo`, `SignalSubject`, the behaviors and `Mentionable`), so a presenter migrates by changing its import. Vue replaces Angular's dependency injection with `useViewPresenter`, `provideViewPresenter` and `injectViewPresenter`, and the `ngpCommand` directive with `v-command`.

## Installation

```sh
yarn add @pixel-brewery/presenter-vue vue rxjs
```

`vue` (`^3.5.0`) and `rxjs` (`^7.8.0`) are peer dependencies.

## Usage

```typescript
// OrderViewPresenter.ts
import { Lockable, ViewPresenter, asyncCommand, command } from '@pixel-brewery/presenter-vue';

export class OrderViewPresenter extends Lockable(ViewPresenter) {
    private readonly _selectedId = this.reactivity.signal<string | null>(null);

    public readonly selectedId = this._selectedId.asReadonly();
    public readonly selectCommand = command<string>((id) => this._selectedId.set(id));
    public readonly saveCommand = asyncCommand(
        () => this.runLocked(() => this.save()),
        undefined,
        this.loadingRef,
    );

    public override initialize(): void {
        super.initialize();
        // Load the data the View binds to.
    }

    private async save(): Promise<void> {
        // Persist the order.
    }
}
```

```vue
<!-- OrderView.vue -->
<script setup lang="ts">
import { commandOptions, useViewPresenter, vCommand } from '@pixel-brewery/presenter-vue';
import { OrderViewPresenter } from './OrderViewPresenter';

const presenter = useViewPresenter(() => new OrderViewPresenter());
</script>

<template>
    <p v-if="presenter.isLoading()">Loading…</p>
    <button
        type="button"
        v-command="commandOptions({ click: presenter.selectCommand }, { parameter: 'order-1' })"
    >
        Select
    </button>
    <button type="button" v-command="{ click: presenter.saveCommand }">Save</button>
</template>
```

A descendant component resolves the same presenter with `injectViewPresenter<OrderViewPresenter>()`.

## Presenter lifecycle

`useViewPresenter(factory)` must be called synchronously in a component's `setup`. It creates the presenter once, provides it to descendants, calls `initialize()` in `onMounted` and disposes it through `disposeViewPresenter` when the component's effect scope stops on unmount. Disposal runs at most once, even when the presenter was disposed earlier.

`provideViewPresenter(presenter)` only provides a presenter whose lifecycle is owned elsewhere. `injectViewPresenter()` throws a descriptive error outside `setup` or when no ancestor provided a presenter.

## The `v-command` directive

Register it globally with `app.directive('command', vCommand)`, or import `vCommand` into `<script setup>`, where Vue exposes it as `v-command`.

The value is either a plain event-to-command map or the result of `commandOptions(bindings, options)`:

| Value                                                | Meaning                                                                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `{ click: save, revealed: reveal }`                  | Bind each event to its command with the default options.                                                             |
| `commandOptions({ click: open }, { parameter: id })` | Bind with options. The directive recognizes this value by its class, so event names never collide with option names. |
| `null` / `undefined`                                 | Bind nothing.                                                                                                        |

The options mirror the inputs of the Angular command directive:

| Option               | Default | Effect                                                                     |
| -------------------- | ------- | -------------------------------------------------------------------------- |
| `parameter`          | —       | Fixed command parameter; `null` and `undefined` fall through to the event. |
| `parameterFromEvent` | —       | Derives the parameter from the event when no fixed parameter is set.       |
| `preventDefault`     | `true`  | Prevents the event's default action.                                       |
| `stopPropagation`    | `true`  | Stops the event from propagating.                                          |
| `disabled`           | `false` | Keeps the host disabled in addition to the `click` gate.                   |

Without `parameter` or `parameterFromEvent` the command receives the `detail` of a `CustomEvent`, otherwise the event itself. A `click` command that cannot execute disables its host, and the host's own `disabled` binding still applies. The directive follows the gate reactively, re-attaches listeners only when the bound commands change and releases everything when the element unmounts. Event modifier syntax such as `keydown.enter`, non-command bindings and Vue directive arguments or modifiers are rejected with a `vCommand:` error.

## Mentions and item actions

`Mentionable` registers a presenter's mention source with the application-wide `viewMentionRegistry`, which selects sources by `location.pathname`. Build an application's `ViewItemActionable` behavior from a registry and an error handler:

```typescript
import {
    createViewItemActionRegistry,
    defineViewItemActionable,
} from '@pixel-brewery/presenter-vue';

const registry = createViewItemActionRegistry([archiveAction]);

export const ViewItemActionable = defineViewItemActionable(
    () => registry,
    () => (error: unknown) => console.error(error),
);
```

## Reactivity

`vueReactivity` implements the core `IReactivity` port. Writable signals wrap a `shallowRef` (values are never turned into reactive proxies) and computed signals wrap Vue `computed`; both use `Object.is` equality and computed signals evaluate lazily. Writes never register a dependency in the effect that performs them.
