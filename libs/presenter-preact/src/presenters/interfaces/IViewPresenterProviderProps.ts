// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import type { ComponentChildren } from 'preact';

// #endregion

/**
 * Properties of {@link ViewPresenterProvider}.
 *
 * @public
 */
export interface IViewPresenterProviderProps {
    // #region Properties

    /**
     * The presenter handed to the child Views, usually the result of {@link useViewPresenter}.
     *
     * @public
     * @readonly
     */
    readonly presenter: IViewPresenter;

    /**
     * The child Views that read the presenter through {@link useViewPresenterContext}.
     *
     * @public
     * @readonly
     */
    readonly children?: ComponentChildren;

    // #endregion
}
