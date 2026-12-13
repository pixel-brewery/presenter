// #region Imports

import { ViewPresenter as CoreViewPresenter } from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../../reactivity/svelteReactivity.js';

// #endregion

/**
 * Signal-based presentation state owned by a Svelte component.
 *
 * @remarks
 * Every signal of the presenter and of its behaviors is tracked by Svelte runes, so components read
 * `presenter.isLoading()` directly in their markup. Create the presenter with
 * {@link useViewPresenter}, which initializes it on mount and disposes it with the component.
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
     * Constructs a new instance of the `ViewPresenter` class on the Svelte reactivity.
     *
     * @public
     */
    public constructor() {
        super(svelteReactivity);
    }

    // #endregion
}
