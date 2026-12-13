# Interface: IAngularSignalKind

Maps the portable signal aliases of `@pixel-brewery/presenter-core` to Angular's signal types.

## Remarks

Importing `@pixel-brewery/presenter-angular` registers this kind through module augmentation, so
every portable contract (`Command.canExecute`, `IViewPresenter.isLoading`, behavior gates) exposes
Angular's `Signal` and `WritableSignal`. Applications keep passing presenter state to Angular APIs
unchanged. Only one adapter may register a signal kind per TypeScript program.

## Extends

- `ISignalKind`

## Properties

### readonlySignal

> `readonly` **readonlySignal**: `Signal`\<`unknown`\>

Angular's read-only signal for the applied value type.

#### Overrides

`ISignalKind.readonlySignal`

***

### value

> `readonly` **value**: `unknown`

Placeholder for the value type the portable signal aliases apply.

#### Inherited from

`ISignalKind.value`

***

### writableSignal

> `readonly` **writableSignal**: `WritableSignal`\<`unknown`\>

Angular's writable signal for the applied value type.

#### Overrides

`ISignalKind.writableSignal`
