// #region Imports

import { createElement, type ReactElement } from 'react';
import type { IViewPresenterProviderProps } from './interfaces/IViewPresenterProviderProps.js';
import { ViewPresenterContext } from './ViewPresenterContext.js';

// #endregion

/**
 * Hands a View's presenter to the child Views rendered inside it.
 *
 * @remarks
 * The provider only shares the presenter; the View that created it with {@link useViewPresenter}
 * keeps owning its lifecycle. Child Views read it with {@link useViewPresenterContext}.
 *
 * @public
 * @param props - The presenter to share and the child Views.
 * @returns The context provider element.
 *
 * @example
 * ```typescript
 * createElement(ViewPresenterProvider, { presenter }, createElement(OrderToolbarView));
 * ```
 */
export function ViewPresenterProvider(props: IViewPresenterProviderProps): ReactElement {
    return createElement(ViewPresenterContext.Provider, { value: props.presenter }, props.children);
}
