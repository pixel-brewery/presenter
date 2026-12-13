// #region Imports

import { ViewPresenter as CoreViewPresenter } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Signal-based presentation state owned by a View, with its state in Preact signals.
 *
 * @remarks
 * Extends the core presenter with the Preact Signals reactivity, so concrete presenters take no
 * constructor argument and compose behaviors such as `Closeable(ViewPresenter)`. A component creates
 * and owns its presenter through {@link useViewPresenter}, which initializes it on mount and disposes
 * it on unmount. Construct presenters without side effects and start work in `initialize()`.
 *
 * @public
 * @abstract
 *
 * @example
 * ```typescript
 * class CounterViewPresenter extends ViewPresenter {
 *     private readonly _count = this.reactivity.signal(0);
 * }
 * ```
 */
export abstract class ViewPresenter extends CoreViewPresenter {
    // #region Ctor

    /**
     * Constructs a new instance of the `ViewPresenter` class on the Preact Signals reactivity.
     *
     * @public
     */
    public constructor() {
        super(preactReactivity);
    }

    // #endregion
}
