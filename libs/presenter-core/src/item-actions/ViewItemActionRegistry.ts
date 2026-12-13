// #region Imports

import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import type { IViewItemAction } from './interfaces/IViewItemAction.js';
import type { IViewItemActionRegistry } from './interfaces/IViewItemActionRegistry.js';

// #endregion

/**
 * Resolves the actions contributed by enabled frontend features.
 *
 * @remarks
 * Every action is validated on construction. Availability is reactive: `available` re-evaluates when
 * an action's `isAvailable` signal changes.
 *
 * @public
 */
export class ViewItemActionRegistry implements IViewItemActionRegistry {
    // #region Fields

    private readonly _byId: Map<string, IViewItemAction> = new Map<string, IViewItemAction>();
    private readonly _available: ReadonlySignal<ReadonlyArray<IViewItemAction>>;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `ViewItemActionRegistry` class.
     *
     * @public
     * @param reactivity - The reactivity that derives the available actions.
     * @param actions - The contributed actions.
     * @throws Error when an action is malformed or its identifier is duplicated.
     */
    public constructor(reactivity: IReactivity, actions: ReadonlyArray<IViewItemAction>) {
        for (const action of actions) {
            if (
                !action ||
                typeof action.id !== 'string' ||
                !action.id.trim() ||
                typeof action.labelKey !== 'string' ||
                !action.labelKey.trim() ||
                typeof action.iconName !== 'string' ||
                !action.iconName.trim() ||
                !Number.isFinite(action.order) ||
                typeof action.isAvailable !== 'function' ||
                typeof action.execute !== 'function' ||
                (action.choices !== undefined && typeof action.choices !== 'function') ||
                this._byId.has(action.id)
            ) {
                throw new Error(
                    `Invalid or duplicate view item action: ${action?.id ?? '<missing>'}`,
                );
            }

            this._byId.set(action.id, action);
        }

        this._available = reactivity.computed(() =>
            actions
                .filter((action) => action.isAvailable())
                .sort((left, right) => left.order - right.order || left.id.localeCompare(right.id)),
        );
    }

    // #endregion

    // #region Properties

    /**
     * Available actions in deterministic menu order.
     *
     * @public
     * @readonly
     */
    public get available(): ReadonlySignal<ReadonlyArray<IViewItemAction>> {
        return this._available;
    }

    // #endregion

    // #region Methods

    /**
     * Finds one registered action by its feature-owned identity.
     *
     * @public
     * @param id - Stable action identifier.
     * @returns The registered action, if present.
     */
    public resolve(id: string): IViewItemAction | undefined {
        return this._byId.get(id);
    }

    // #endregion
}
