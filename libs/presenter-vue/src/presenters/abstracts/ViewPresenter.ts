// #region Imports

import { ViewPresenter as CoreViewPresenter } from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../../reactivity/vueReactivity.js';

// #endregion

/**
 * Base class of Vue presenters: every signal, command and behavior state it owns is Vue-reactive.
 *
 * @remarks
 * Create the presenter through {@link useViewPresenter} in the View component's `setup`, which
 * initializes it on mount, provides it to descendants and disposes it with the component's scope.
 *
 * @public
 * @abstract
 *
 * @example
 * ```typescript
 * class OrderViewPresenter extends Lockable(ViewPresenter) {}
 * ```
 */
export abstract class ViewPresenter extends CoreViewPresenter {
    // #region Ctor

    /**
     * Constructs a new instance of the `ViewPresenter` class on the Vue reactivity.
     *
     * @public
     */
    public constructor() {
        super(vueReactivity);
    }

    // #endregion
}
