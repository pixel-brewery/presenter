# Variable: VIEW\_PRESENTER

> `const` **VIEW\_PRESENTER**: `InjectionKey`\<[`IViewPresenter`](../interfaces/IViewPresenter.md)\>

Injection key under which a View component provides its presenter to its descendants.

## Remarks

Use [provideViewPresenter](../functions/provideViewPresenter.md) and [injectViewPresenter](../functions/injectViewPresenter.md) rather than Vue's `provide` and
`inject` with this key, so a missing presenter fails with a clear error.
