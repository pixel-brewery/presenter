// #region Imports

import { InjectionToken } from '@angular/core';
import type { IViewItemAction } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Multi-provider token for independent, feature-owned contextual item actions.
 *
 * @public
 */
export const VIEW_ITEM_ACTIONS: InjectionToken<ReadonlyArray<IViewItemAction>> = new InjectionToken<
    ReadonlyArray<IViewItemAction>
>('VIEW_ITEM_ACTIONS');
