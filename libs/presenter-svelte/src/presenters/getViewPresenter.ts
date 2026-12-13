// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import { getContext, hasContext } from 'svelte';
import { VIEW_PRESENTER_CONTEXT } from './VIEW_PRESENTER_CONTEXT.js';

// #endregion

/**
 * Resolves the view presenter provided by the nearest ancestor component.
 *
 * @remarks
 * Call it during component initialization. The type parameter is not checked at runtime; it names the
 * presenter the ancestor is known to provide.
 *
 * @public
 * @typeParam T - The expected presenter type.
 * @returns The provided presenter.
 * @throws Error when no ancestor provided a presenter through {@link useViewPresenter} or
 * {@link setViewPresenter}, or from Svelte when called outside component initialization.
 */
export function getViewPresenter<T extends IViewPresenter = IViewPresenter>(): T {
    if (!hasContext(VIEW_PRESENTER_CONTEXT)) {
        throw new Error(
            'getViewPresenter: no view presenter was provided; call useViewPresenter() or setViewPresenter() in an ancestor component.',
        );
    }

    return getContext<T>(VIEW_PRESENTER_CONTEXT);
}
