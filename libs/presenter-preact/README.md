# @pixel-brewery/presenter-preact

Preact adapter for Pixel Brewery Presenter, the framework-neutral Model-View-Presenter runtime. Presenter state lives in Preact Signals (`@pixel-brewery/presenter-signals`). The adapter loads `@preact/signals`, so a component that reads a presenter signal during render re-renders when it changes; `useSignalValue` is the explicit form, and `toPreactSignal` passes a signal to JSX for text updates without re-rendering.

The package re-exports the portable contracts of `@pixel-brewery/presenter-core` (types, behaviors such as `Closeable`, `Hydratable`, `Lockable`, `Pageable`, `Refreshable` and `Trackable`, `map`, `pipe`, `disposeViewPresenter`) under the names of `@pixel-brewery/ngpel-mvp`, so presenters move between adapters by changing the import.

## Installation

```sh
yarn add @pixel-brewery/presenter-preact preact @preact/signals rxjs
```

Requires Preact 10.25 or 11, `@preact/signals` 2 and RxJS 7.8.

## Usage

```typescript
import { h, type ComponentChild } from 'preact';
import {
    asyncCommand,
    command,
    type AsyncCommand,
    type Command,
    type ReadonlySignal,
    type WritableSignal,
    useCommand,
    useSignalValue,
    useViewPresenter,
    ViewPresenter,
} from '@pixel-brewery/presenter-preact';

class CounterViewPresenter extends ViewPresenter {
    private readonly _count: WritableSignal<number> = this.reactivity.signal(0);
    private readonly _canIncrement: ReadonlySignal<boolean> = this.reactivity.computed(
        () => this._count() < 10,
    );
    private readonly _incrementCommand: Command<number> = command<number>(
        (step) => this._count.update((value) => value + step),
        this._canIncrement,
    );
    private readonly _saveCommand: AsyncCommand<void> = asyncCommand<void>(
        () => this.save(),
        undefined,
        this.loadingRef,
    );

    public get count(): ReadonlySignal<number> {
        return this._count.asReadonly();
    }

    public get incrementCommand(): Command<number> {
        return this._incrementCommand;
    }

    public get saveCommand(): AsyncCommand<void> {
        return this._saveCommand;
    }

    public override initialize(): void {
        super.initialize();
        // Start loading here; construction must stay free of side effects.
    }

    private async save(): Promise<void> {
        await fetch('/api/counter', {
            method: 'PUT',
            body: String(this._count()),
            signal: this.abortRef.signal,
        });
    }
}

export function CounterView(): ComponentChild {
    const presenter = useViewPresenter(() => new CounterViewPresenter());
    const count = useSignalValue(presenter.count);
    const isLoading = useSignalValue(presenter.isLoading);
    const incrementRef = useCommand({ click: presenter.incrementCommand }, { parameter: 1 });
    const saveRef = useCommand({ click: presenter.saveCommand });

    return h(
        'section',
        { 'aria-busy': isLoading },
        h('output', null, count),
        h('button', { ref: incrementRef, type: 'button' }, 'Increment'),
        h('button', { ref: saveRef, type: 'button' }, 'Save'),
    );
}
```

## API

| Export                                                              | Purpose                                                                                                                    |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ViewPresenter`                                                     | Abstract presenter base with a no-argument constructor on Preact Signals. Compose behaviors as `Closeable(ViewPresenter)`. |
| `command`, `asyncCommand`, `asyncAwaitCommand`, `compositeCommand`  | Command factories bound to Preact Signals.                                                                                 |
| `trackableSignal`, `withUndoRedo`                                   | Undo/redo history for a signal or for a `Trackable` presenter.                                                             |
| `SignalSubject`                                                     | Signal-backed subject with `new SignalSubject(initial)`.                                                                   |
| `useViewPresenter(factory)`                                         | Creates the presenter once per component, calls `initialize()` on mount and `disposeViewPresenter()` on unmount.           |
| `useSignalValue(signal)`                                            | Reads a signal and re-renders on change through a Preact Signals `effect`, independent of the render integration.          |
| `toPreactSignal(signal)`                                            | The Preact signal behind a presenter signal, for JSX text bindings.                                                        |
| `ViewPresenterProvider`, `useViewPresenterContext()`                | Share a View's presenter with child Views; the hook throws outside a provider.                                             |
| `useCommand(bindings, options?)`                                    | Ref callback that binds commands to element events and reflects `canExecute` into `disabled`.                              |
| `viewMentionRegistry`, `Mentionable`                                | Mention registry over the browser location and the behavior that registers with it.                                        |
| `createViewItemActionRegistry(actions)`, `defineViewItemActionable` | Item-action registry and the behavior factory that reads it.                                                               |

### Lifecycle

A disposed presenter cannot be initialized again. When the mount effect runs again after its cleanup, for example under hot module replacement or a StrictMode through `preact/compat`, `useViewPresenter` creates a fresh presenter, initializes it and re-renders the component with it. The previous one stays disposed. Presenters must not start work in their constructor.

### Commands

`useCommand` returns a stable ref callback. It owns a `CommandBinding` from `@pixel-brewery/presenter-browser` while the element is attached and removes every listener through the ref cleanup function. The parameter is resolved as `parameter`, then `parameterFromEvent`, then a `CustomEvent`'s `detail`, then the event. `preventDefault` and `stopPropagation` default to `true`. A host bound to `click` is disabled while the command cannot execute or the `disabled` option is `true`; pass `disabled` through the options rather than as an element property. Modifier event names such as `keydown.enter` throw an error that starts with `useCommand`.

### Mentions and item actions

```typescript
class OrdersViewPresenter extends Mentionable(ViewPresenter) {
    public override getViewMentionSource(): IViewMentionSource {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => this.orderMentions() };
    }
}

const itemActions = createViewItemActionRegistry(featureActions);
export const ViewItemActionable = defineViewItemActionable(
    () => itemActions,
    () => reportError,
);
```
