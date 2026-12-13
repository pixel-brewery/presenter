// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { DisposableRef } from '../../refs/DisposableRef.js';
import type { InitializableRef } from '../../refs/InitializableRef.js';

// #endregion

/**
 * Lifecycle and loading contract every presenter of the Model-View-Presenter triad fulfils. A
 * `View` drives `initialize()` and `dispose()`; the signals let the template react without
 * knowing which concrete presenter is bound.
 *
 * @public
 */
export interface IViewPresenter extends InitializableRef, DisposableRef {
    // #region Properties

    /**
     * Emits `true` while at least one tracked operation is active.
     *
     * @public
     */
    readonly isLoading: ReadonlySignal<boolean>;

    /**
     * Becomes `true` after `dispose()` was called.
     *
     * @public
     */
    readonly disposed: ReadonlySignal<boolean>;

    /**
     * Becomes `true` after `initialize()` was called.
     *
     * @public
     */
    readonly initialized: ReadonlySignal<boolean>;

    // #endregion
}
