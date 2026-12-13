# Interface: IPageable

Contract of the Pageable presenter behavior: the paging window a data query needs and the
command a paginator binds to.

## Properties

### currentPage

> `readonly` **currentPage**: [`IReadonlySignal`](IReadonlySignal.md)\<`number`\>

Current page, counted from one.

***

### pageChangedCommand

> `readonly` **pageChangedCommand**: [`Command`](../type-aliases/Command.md)\<`unknown`\>

Command a paginator executes when the page changes.

#### Remarks

Accepts a one-based page number, an object carrying a zero-based `pageIndex`, or a custom
event whose `detail` carries one. Anything else is ignored, so an unrecognised event cannot
move the presenter to an undefined page.

***

### skip

> `readonly` **skip**: [`IReadonlySignal`](IReadonlySignal.md)\<`number`\>

Number of items to skip for the current page.

***

### take

> `readonly` **take**: [`IReadonlySignal`](IReadonlySignal.md)\<`number`\>

Number of items per page.

***

### total

> `readonly` **total**: [`IReadonlySignal`](IReadonlySignal.md)\<`number`\>

Total number of items available, as reported by [IPageable.setTotal](#settotal).

## Methods

### onPageChanged()

> **onPageChanged**(): `void`

Runs after the page changed. Override to reload the data for the new window.

#### Returns

`void`

#### Remarks

Public because TypeScript mixins cannot declare protected extension points. It is a subclass
extension point — do not call it from a template.

***

### resetPage()

> **resetPage**(): `void`

Returns to the first page, for example after a filter changed.

#### Returns

`void`

***

### setTotal()

> **setTotal**(`value`): `void`

Reports how many items exist in total.

#### Parameters

##### value

`number`

The new total.

#### Returns

`void`
