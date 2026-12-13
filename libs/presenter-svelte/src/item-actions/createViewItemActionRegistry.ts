// #region Imports

import { ViewItemActionRegistry, type IViewItemAction } from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';

// #endregion

/**
 * Creates a registry of the item actions contributed by the application's features.
 *
 * @remarks
 * `available` is a Svelte-tracked signal that re-evaluates when an action's `isAvailable` changes.
 * Pass the registry to `defineViewItemActionable` to build the `ViewItemActionable` behavior.
 *
 * @public
 * @param actions - The contributed actions.
 * @returns The registry, with every action validated.
 * @throws Error when an action is malformed or its identifier is duplicated.
 */
export function createViewItemActionRegistry(
    actions: ReadonlyArray<IViewItemAction>,
): ViewItemActionRegistry {
    return new ViewItemActionRegistry(svelteReactivity, actions);
}
