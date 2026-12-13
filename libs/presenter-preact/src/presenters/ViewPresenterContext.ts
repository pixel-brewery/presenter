// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import { createContext, type Context } from 'preact';

// #endregion

/**
 * Context through which {@link ViewPresenterProvider} hands a View's presenter to its child Views.
 *
 * @internal
 */
export const ViewPresenterContext: Context<IViewPresenter | null> =
    createContext<IViewPresenter | null>(null);
