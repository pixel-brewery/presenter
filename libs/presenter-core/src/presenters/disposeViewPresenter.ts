// #region Imports

import type { IViewPresenter } from './interfaces/IViewPresenter.js';

// #endregion

let disposingPresenters: WeakSet<IViewPresenter> | undefined;

/**
 * Runs managed teardown once across the View and the presenter's owning scope.
 *
 * @remarks
 * Adapters call this from the destruction hook of the scope that created the presenter. A presenter
 * that is already disposed or disposing is left untouched, so View and scope teardown never dispose
 * twice.
 *
 * @public
 * @param presenter - The presenter to dispose.
 */
export function disposeViewPresenter(presenter: IViewPresenter): void {
    if (disposingPresenters?.has(presenter) || presenter.disposed()) {
        return;
    }

    (disposingPresenters ??= new WeakSet()).add(presenter);
    presenter.dispose();
}
