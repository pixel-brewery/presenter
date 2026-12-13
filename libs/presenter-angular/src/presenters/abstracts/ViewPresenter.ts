// #region Imports

import { DestroyRef, inject, Injectable } from '@angular/core';
import {
    disposeViewPresenter,
    ViewPresenter as PortableViewPresenter,
} from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../../reactivity/angularReactivity.js';

// #endregion

/**
 * Signal-based presentation state owned by a {@link View}.
 *
 * @remarks
 * The presenter binds itself to the destruction of the injector that created it, so it releases its
 * tracked subscriptions and aborts its in-flight work even when no View ever ran `ngOnDestroy`.
 * Loading is counted, not flagged: `withLoading` balances one enter against one leave, and an
 * Observable only counts while something is subscribed to it.
 *
 * Every concrete presenter carries its own `@Injectable()`: Angular refuses to instantiate a class
 * that only inherits the decorator.
 *
 * @public
 * @abstract
 *
 * @example
 * ```typescript
 * @Injectable()
 * class OrderViewPresenter extends ViewPresenter {}
 * ```
 */
@Injectable()
export abstract class ViewPresenter extends PortableViewPresenter {
    // #region Ctor

    /**
     * Constructs a new instance of the `ViewPresenter` class.
     *
     * @public
     * @param destroyRef - The destruction scope the presenter disposes with; injected when omitted.
     */
    public constructor(destroyRef: DestroyRef = inject(DestroyRef)) {
        super(angularReactivity);

        destroyRef.onDestroy(() => disposeViewPresenter(this));
    }

    // #endregion
}
