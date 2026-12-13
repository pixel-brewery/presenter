// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import { setContext } from 'svelte';
import { VIEW_PRESENTER_CONTEXT } from './VIEW_PRESENTER_CONTEXT.js';

// #endregion

/**
 * Provides a view presenter to the descendants of the current component.
 *
 * @remarks
 * Call it during component initialization. It only shares the presenter; the caller keeps owning its
 * lifecycle. {@link useViewPresenter} provides, initializes and disposes in one call.
 *
 * @public
 * @typeParam T - The presenter type.
 * @param presenter - The presenter descendants resolve through {@link getViewPresenter}.
 * @returns The provided presenter.
 * @throws Error from Svelte when called outside component initialization.
 */
export function setViewPresenter<T extends IViewPresenter>(presenter: T): T {
    return setContext(VIEW_PRESENTER_CONTEXT, presenter);
}
