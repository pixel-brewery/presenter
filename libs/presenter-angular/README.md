# @pixel-brewery/presenter-angular

Angular adapter for Pixel Brewery Presenter and the successor of `@pixel-brewery/ngpel-mvp`. Presenter
state is held in native Angular signals, and the package augments the portable signal types so every
contract exposes Angular's `Signal` and `WritableSignal`.

```typescript
@Injectable()
class OrderViewPresenter extends Refreshable(ViewPresenter) {
    public readonly saveCommand = asyncCommand<void>(() => this.save(), undefined, this.loadingRef);
}

@Component({
    selector: 'app-orders',
    imports: [CommandDirective],
    template: `<button type="button" [presenterCommand]="{ click: presenter.saveCommand }">
        Save
    </button>`,
    providers: [provideViewPresenter(OrderViewPresenter)],
})
class OrderView extends View<OrderViewPresenter> {}
```

## Migrating from `@pixel-brewery/ngpel-mvp`

The public API keeps every name and behavior of `ngpel-mvp`; the original spec suite runs unchanged
against this package. Replace the import specifier and rename the command directive bindings:

| ngpel-mvp                                | presenter-angular                    |
| ---------------------------------------- | ------------------------------------ |
| `[ngpCommand]`                           | `[presenterCommand]`                 |
| `ngpCommandParameter`                    | `presenterCommandParameter`          |
| `ngpCommandParameterFromEvent`           | `presenterCommandParameterFromEvent` |
| `ngpCommandPreventDefault`               | `presenterCommandPreventDefault`     |
| `ngpCommandStopPropagation`              | `presenterCommandStopPropagation`    |
| `#ref="ngpCommand"`                      | `#ref="presenterCommand"`            |
| token description `NGPEL_VIEW_PRESENTER` | `PRESENTER_VIEW_PRESENTER`           |

`ViewItemActionable` and `ViewItemActionRegistry.available` are exposed through getters instead of
instance fields; reading them is unchanged.
