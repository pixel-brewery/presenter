// #region Imports

import type { IPresenterController } from './interfaces/IPresenterController.js';
import type { IPresenterControllerHostRef } from './interfaces/IPresenterControllerHostRef.js';
import type { IViewPresenter } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * A class or factory function that produces a presenter controller for a host.
 *
 * @remarks
 * Both `PresenterControllerFactory<Controller>` and the original
 * `PresenterControllerFactory<Presenter, Controller>` spelling are supported.
 *
 * @typeParam TPresenterOrController - The presenter type, or the controller for the one-argument form.
 * @typeParam TController - The concrete controller type for the two-argument form.
 * @public
 */
export type PresenterControllerFactory<
    TPresenterOrController extends IViewPresenter | IPresenterController,
    TController extends IPresenterController = TPresenterOrController extends IPresenterController
        ? TPresenterOrController
        : IPresenterController<
              TPresenterOrController extends IViewPresenter
                  ? TPresenterOrController
                  : IViewPresenter
          >,
> =
    | ((
          host: IPresenterControllerHostRef<
              TPresenterOrController extends IViewPresenter
                  ? TPresenterOrController
                  : IViewPresenter
          >,
      ) => TController)
    | (new (
          host: IPresenterControllerHostRef<
              TPresenterOrController extends IViewPresenter
                  ? TPresenterOrController
                  : IViewPresenter
          >,
      ) => TController);
