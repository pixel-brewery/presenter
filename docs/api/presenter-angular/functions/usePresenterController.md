# Function: usePresenterController()

Constructs or invokes the controller factory in the presenter's injection context.

## Param

**controllerFactory**

The controller class, or a factory that builds one from the host.

## Call Signature

> **usePresenterController**\<`TController`\>(`controllerFactory`): `TController`

Creates a presenter controller and binds it to the lifetime of the presenter that creates it.

Call it from a field initializer or the constructor of a presenter. The controller is constructed
inside the presenter's injection context, so it may `inject()` whatever it needs, and it is
disconnected when the presenter's injector is destroyed — no lifecycle hook has to be forwarded.

### Type Parameters

#### TController

`TController` *extends* [`IPresenterController`](../interfaces/IPresenterController.md)\<[`IViewPresenter`](../interfaces/IViewPresenter.md)\>

The concrete controller type.

### Parameters

#### controllerFactory

[`PresenterControllerFactory`](../type-aliases/PresenterControllerFactory.md)\<`TController`\>

The controller class, or a factory that builds one from the host.

### Returns

`TController`

The connected controller.

### Example

```typescript
@Injectable()
export class OrderListViewPresenter extends ViewPresenter {
    public readonly filters = usePresenterController(FilterController);
    public readonly presence = usePresenterController((host) => new PresenceController(host, config));
}
```

## Call Signature

> **usePresenterController**\<`TPresenter`, `TController`\>(`controllerFactory`): `TController`

Creates a presenter controller that is typed against the presenter hosting it.

### Type Parameters

#### TPresenter

`TPresenter` *extends* [`IViewPresenter`](../interfaces/IViewPresenter.md)

The presenter type the controller reads through its host.

#### TController

`TController` *extends* [`IPresenterController`](../interfaces/IPresenterController.md)\<`TPresenter`\>

The concrete controller type.

### Parameters

#### controllerFactory

((`host`) => `TController`) \| (new (`host`) => `TController`)

The controller class, or a factory that builds one from the typed host.

### Returns

`TController`

The connected controller.
