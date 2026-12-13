// #region Imports

import { ViewItemActionRegistry, type IViewItemAction } from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Creates a registry of view item actions whose availability is Vue-reactive.
 *
 * @remarks
 * Pass the registry to `defineViewItemActionable` to build the `ViewItemActionable` behavior of an
 * application, typically together with the application's error handler.
 *
 * @public
 * @param actions - The contributed actions.
 * @returns The registry resolving the actions.
 * @throws Error when an action is malformed or its identifier is duplicated.
 *
 * @example
 * ```typescript
 * const registry = createViewItemActionRegistry([archiveAction]);
 * export const ViewItemActionable = defineViewItemActionable(() => registry, () => reportError);
 * ```
 */
export function createViewItemActionRegistry(
    actions: ReadonlyArray<IViewItemAction>,
): ViewItemActionRegistry {
    return new ViewItemActionRegistry(vueReactivity, actions);
}
