// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import { hasInjectionContext, inject } from 'vue';
import { VIEW_PRESENTER } from './VIEW_PRESENTER.js';

// #endregion

/**
 * Resolves the presenter provided by the nearest ancestor View component.
 *
 * @remarks
 * A component never resolves a presenter it provided itself; it already holds that instance. The
 * type argument is an unchecked assertion about the ancestor's concrete presenter.
 *
 * @public
 * @typeParam T - The concrete presenter type the ancestor provides.
 * @returns The provided presenter.
 * @throws Error when called outside a component's `setup` or when no ancestor provided a presenter.
 */
export function injectViewPresenter<T extends IViewPresenter = IViewPresenter>(): T {
    if (!hasInjectionContext()) {
        throw new Error(
            'injectViewPresenter: call it synchronously from a component setup function.',
        );
    }

    const presenter = inject(VIEW_PRESENTER, null);

    if (!presenter) {
        throw new Error(
            'injectViewPresenter: no ancestor component provided a presenter; call useViewPresenter or provideViewPresenter in an ancestor setup.',
        );
    }

    return presenter as T;
}
