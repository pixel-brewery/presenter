// #region Imports

import { DestroyRef, EnvironmentInjector, inject, Injector } from '@angular/core';
import type { IPresenterController } from './interfaces/IPresenterController.js';
import type { IPresenterControllerHostRef } from './interfaces/IPresenterControllerHostRef.js';
import type { PresenterControllerFactory } from './PresenterControllerFactory.js';
import type { IViewPresenter } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Creates a presenter controller and binds it to the lifetime of the presenter that creates it.
 *
 * Call it from a field initializer or the constructor of a presenter. The controller is constructed
 * inside the presenter's injection context, so it may `inject()` whatever it needs, and it is
 * disconnected when the presenter's injector is destroyed — no lifecycle hook has to be forwarded.
 *
 * @typeParam TController - The concrete controller type.
 * @public
 * @param controllerFactory - The controller class, or a factory that builds one from the host.
 * @returns The connected controller.
 *
 * @example
 * ```typescript
 * @Injectable()
 * export class OrderListViewPresenter extends ViewPresenter {
 *     public readonly filters = usePresenterController(FilterController);
 *     public readonly presence = usePresenterController((host) => new PresenceController(host, config));
 * }
 * ```
 */
export function usePresenterController<TController extends IPresenterController>(
    controllerFactory: PresenterControllerFactory<TController>,
): TController;
/**
 * Creates a presenter controller that is typed against the presenter hosting it.
 *
 * @typeParam TPresenter - The presenter type the controller reads through its host.
 * @typeParam TController - The concrete controller type.
 * @public
 * @param controllerFactory - The controller class, or a factory that builds one from the typed host.
 * @returns The connected controller.
 */
export function usePresenterController<
    TPresenter extends IViewPresenter,
    TController extends IPresenterController<TPresenter>,
>(
    controllerFactory:
        | ((host: IPresenterControllerHostRef<TPresenter>) => TController)
        | (new (host: IPresenterControllerHostRef<TPresenter>) => TController),
): TController;
/**
 * Constructs or invokes the controller factory in the presenter's injection context.
 *
 * @public
 * @param controllerFactory - The controller class, or a factory that builds one from the host.
 * @returns The connected controller.
 */
export function usePresenterController(
    controllerFactory: PresenterControllerFactory<IViewPresenter, IPresenterController>,
): IPresenterController {
    const destroyRef = inject(DestroyRef);
    const hostRef: IPresenterControllerHostRef = {
        injector: inject(Injector),
        presenter: inject(EnvironmentInjector) as unknown as IViewPresenter,
    };
    const isConstructor = controllerFactory.prototype?.constructor === controllerFactory;
    const controller = isConstructor
        ? new (
              controllerFactory as new (host: IPresenterControllerHostRef) => IPresenterController
          )(hostRef)
        : (controllerFactory as (host: IPresenterControllerHostRef) => IPresenterController)(
              hostRef,
          );

    destroyRef.onDestroy(() => controller.presenterDisconnected?.());
    controller.presenterConnected?.();

    return controller;
}
