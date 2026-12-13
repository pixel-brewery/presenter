// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import type { InjectionKey } from 'vue';

// #endregion

/**
 * Injection key under which a View component provides its presenter to its descendants.
 *
 * @remarks
 * Use {@link provideViewPresenter} and {@link injectViewPresenter} rather than Vue's `provide` and
 * `inject` with this key, so a missing presenter fails with a clear error.
 *
 * @public
 */
export const VIEW_PRESENTER: InjectionKey<IViewPresenter> = Symbol('VIEW_PRESENTER');
