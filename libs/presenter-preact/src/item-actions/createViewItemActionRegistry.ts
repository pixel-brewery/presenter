// #region Imports

import { ViewItemActionRegistry, type IViewItemAction } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Creates the registry of view item actions contributed by the enabled features, with its available
 * actions derived in a Preact signal.
 *
 * @remarks
 * Hand the registry to `defineViewItemActionable(() => registry, () => reportError)` to build the
 * application's `ViewItemActionable` behavior.
 *
 * @public
 * @param actions - The contributed actions.
 * @returns The registry resolving and ordering the actions.
 * @throws Error when an action is malformed or its identifier is duplicated.
 */
export function createViewItemActionRegistry(
    actions: ReadonlyArray<IViewItemAction>,
): ViewItemActionRegistry {
    return new ViewItemActionRegistry(preactReactivity, actions);
}
