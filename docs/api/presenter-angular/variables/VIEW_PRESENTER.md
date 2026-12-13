# Variable: VIEW\_PRESENTER

> `const` **VIEW\_PRESENTER**: `InjectionToken`\<[`IViewPresenter`](../interfaces/IViewPresenter.md)\>

Token a [View](../classes/View.md) resolves its presenter through. Views provide the concrete presenter in
component-level DI, typically via [provideViewPresenter](../functions/provideViewPresenter.md).

## Remarks

The token is compared by identity, so an application must resolve every provider site against
this single token; two copies of the package would produce two incompatible tokens.
