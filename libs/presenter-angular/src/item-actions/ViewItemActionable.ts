// #region Imports

import { ErrorHandler, inject } from '@angular/core';
import {
    defineViewItemActionable,
    type IMentionable,
    type IViewItemActionable,
    type PresenterBehaviorBase,
    type PresenterBehaviorReturn,
} from '@pixel-brewery/presenter-core';
import { ViewItemActionRegistry } from './ViewItemActionRegistry.js';

// #endregion

/**
 * Adds only generic, registry-backed item actions to a mentionable presenter.
 *
 * @remarks
 * The registry and Angular's `ErrorHandler` are injected while the presenter is constructed; an
 * action that throws is reported to the `ErrorHandler`.
 *
 * @public
 * @typeParam T - Presenter constructor that supplies the current view items.
 * @param base - Presenter constructor to extend.
 * @returns A presenter constructor with contextual actions.
 */
export const ViewItemActionable: <
    T extends PresenterBehaviorReturn<PresenterBehaviorBase, IMentionable>,
>(
    base: T,
) => PresenterBehaviorReturn<T, IViewItemActionable> = defineViewItemActionable(
    () => inject(ViewItemActionRegistry),
    () => {
        const errorHandler = inject(ErrorHandler);

        return (error: unknown): void => errorHandler.handleError(error);
    },
);
