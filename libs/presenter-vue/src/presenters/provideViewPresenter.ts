// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import { getCurrentInstance, provide } from 'vue';
import { VIEW_PRESENTER } from './VIEW_PRESENTER.js';

// #endregion

/**
 * Provides a presenter to the descendants of the current component.
 *
 * @remarks
 * Only provides; it neither initializes nor disposes the presenter. {@link useViewPresenter} calls it
 * for the presenter it owns. Use it directly when a presenter's lifecycle is owned elsewhere.
 *
 * @public
 * @typeParam T - The concrete presenter type.
 * @param presenter - The presenter descendants resolve through {@link injectViewPresenter}.
 * @returns The provided presenter.
 * @throws Error when called outside a component's `setup`.
 */
export function provideViewPresenter<T extends IViewPresenter>(presenter: T): T {
    if (!getCurrentInstance()) {
        throw new Error(
            'provideViewPresenter: call it synchronously from a component setup function.',
        );
    }

    provide(VIEW_PRESENTER, presenter);

    return presenter;
}
