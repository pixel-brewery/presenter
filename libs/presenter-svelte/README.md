# @pixel-brewery/presenter-svelte

Svelte 5 adapter for Pixel Brewery Presenter. Presenter signals are tracked by runes, presenters follow the component lifecycle, and commands bind to elements through an action or an attachment.

The public names match the Angular adapter (`@pixel-brewery/presenter-angular`): presenters, behaviors and the `command`, `asyncCommand`, `asyncAwaitCommand`, `compositeCommand`, `trackableSignal` and `withUndoRedo` factories move over by changing the import.

## Installation

```sh
yarn add @pixel-brewery/presenter-svelte svelte rxjs
```

Requires `svelte` `^5.29.0` (attachments) and `rxjs` `^7.8.0`.

## Presenter

```typescript
// OrderViewPresenter.ts
import { asyncCommand, Lockable, ViewPresenter } from '@pixel-brewery/presenter-svelte';

export class OrderViewPresenter extends Lockable(ViewPresenter) {
    private readonly _orders = this.reactivity.signal<ReadonlyArray<string>>([]);

    public readonly saveCommand = asyncCommand<string>(
        (order) => this.runLocked(() => api.save(order)),
        undefined,
        this.loadingRef,
    );

    public get orders() {
        return this._orders.asReadonly();
    }

    public override initialize(): void {
        super.initialize();
        void this.withLoading(async () => this._orders.set(await api.load()));
    }
}
```

## View

```svelte
<!-- OrderView.svelte -->
<script lang="ts">
    import { commandAttachment, useViewPresenter } from '@pixel-brewery/presenter-svelte';
    import { OrderViewPresenter } from './OrderViewPresenter';

    const presenter = useViewPresenter(() => new OrderViewPresenter());
    const count = $derived(presenter.orders().length);
</script>

{#if presenter.isLoading()}<progress></progress>{/if}

<p>{count} orders</p>

{#each presenter.orders() as order (order)}
    <button type="button" {@attach commandAttachment({ click: presenter.saveCommand }, { parameter: order })}>
        Save {order}
    </button>
{/each}
```

`useViewPresenter(factory)` must be called during component initialization. It creates the presenter once, provides it to descendants, calls `initialize()` on mount and disposes it when the component is destroyed. Descendants resolve it with `getViewPresenter<OrderViewPresenter>()`; `setViewPresenter(presenter)` shares a presenter whose lifecycle is owned elsewhere.

Presenter signals are callables. Read them in markup, `$derived` or `$effect`, and Svelte updates when they change.

## Command binding

Both forms take the event-to-command bindings and the options of the Angular `ngpCommand` directive:

| Option               | Default     | Meaning                                                                              |
| -------------------- | ----------- | ------------------------------------------------------------------------------------ |
| `parameter`          | `undefined` | Fixed command parameter; wins over the event.                                        |
| `parameterFromEvent` | `undefined` | Maps the event to the parameter; otherwise a `CustomEvent`'s `detail` or the event.  |
| `preventDefault`     | `true`      | Prevents the event's default action.                                                 |
| `stopPropagation`    | `true`      | Stops the event's propagation.                                                       |
| `disabled`           | `undefined` | The element's own disabled state, combined with `canExecute` of the `click` command. |

```svelte
<!-- Attachment (Svelte 5.29+): re-attached when state read in the expression changes. -->
<button type="button" {@attach commandAttachment({ click: presenter.saveCommand }, { disabled: isReadOnly })}>Save</button>

<!-- Action: Svelte calls update when the parameter changes. -->
<button type="button" use:commandAction={{ bindings: { click: presenter.saveCommand }, disabled: isReadOnly }}>Save</button>
```

A `click` command that cannot execute disables its host and follows `canExecute` reactively. Pass the element's own disabled state through the `disabled` option rather than a separate `disabled` attribute, which would overwrite the reflected state. Modifier events such as `keydown.enter` are rejected with an error prefixed `command`. The action is named `commandAction` because `command` is the command factory.

## Other exports

- `svelteReactivity`: the `IReactivity` implementation, for core APIs that take a reactivity explicitly.
- `SignalSubject`: a subject whose latest value is a Svelte-tracked signal; `new SignalSubject(initial)`.
- `Mentionable` and `viewMentionRegistry`: registers a presenter's mention source with a registry that reads the browser location.
- `createViewItemActionRegistry(actions)` and `defineViewItemActionable(resolveRegistry, resolveErrorHandler)`: build the `ViewItemActionable` behavior for the application's registry and error handler.
- Core contracts and behaviors: `Closeable`, `Hydratable`, `Lockable`, `Pageable`, `Refreshable`, `Trackable`, `map`, `pipe`, `disposeViewPresenter` and the portable types.
