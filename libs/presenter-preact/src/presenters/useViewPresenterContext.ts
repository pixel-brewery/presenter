// #region Imports

import type { IViewPresenter } from '@pixel-brewery/presenter-core';
import { useContext } from 'preact/hooks';
import { ViewPresenterContext } from './ViewPresenterContext.js';

// #endregion

/**
 * Reads the presenter shared by the nearest {@link ViewPresenterProvider}.
 *
 * @remarks
 * The type argument is not checked at runtime; it names the presenter type the enclosing View
 * provides, as `inject(VIEW_PRESENTER)` does in the Angular adapter.
 *
 * @public
 * @typeParam TPresenter - The presenter type provided by the enclosing View.
 * @returns The provided presenter.
 * @throws Error when no {@link ViewPresenterProvider} encloses the calling component.
 */
export function useViewPresenterContext<
    TPresenter extends IViewPresenter = IViewPresenter,
>(): TPresenter {
    const presenter = useContext(ViewPresenterContext);

    if (presenter === null) {
        throw new Error(
            'useViewPresenterContext: no ViewPresenterProvider encloses this component; render it inside <ViewPresenterProvider presenter={...}>.',
        );
    }

    return presenter as TPresenter;
}
