# Interface: IRefreshable

Contract for a presenter whose current projection can be reloaded on demand.

## Properties

### canRefresh

> `readonly` **canRefresh**: [`IReadonlySignal`](IReadonlySignal.md)\<`boolean`\>

Whether a refresh can start without overlapping an active load.

***

### refreshCommand

> `readonly` **refreshCommand**: [`Command`](../type-aliases/Command.md)\<`void`\>

Command that reloads the presenter's current projection.

## Methods

### onExecuteRefresh()

> **onExecuteRefresh**(): `void`

Reloads the current projection when the refresh command executes.

#### Returns

`void`

#### Remarks

Public because TypeScript mixins cannot declare protected extension points. Override in a
concrete presenter; Views invoke [IRefreshable.refreshCommand](#refreshcommand) instead.
