# Interface: IViewItemActionable

Presenter-facing contract for registered contextual item actions.

## Properties

### executeViewItemActionCommand

> `readonly` **executeViewItemActionCommand**: [`AsyncCommand`](../type-aliases/AsyncCommand.md)\<[`IViewItemActionSelection`](IViewItemActionSelection.md)\>

Executes an available action for a current view item; failures go to the error handler.

***

### openViewItemActionCommand

> `readonly` **openViewItemActionCommand**: [`Command`](../type-aliases/Command.md)\<`string`\>

Runs the `open` hook of an available action, identified by its id.

***

### viewItemActions

> `readonly` **viewItemActions**: [`IReadonlySignal`](IReadonlySignal.md)\<readonly [`IViewItemAction`](IViewItemAction.md)[]\>

The available actions in menu order.
