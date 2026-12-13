// #region Imports

import type { IMentionable } from '../../behaviors/interfaces/IMentionable.js';
import type { PresenterBehaviorBase } from '../../behaviors/PresenterBehaviorBase.js';
import type { PresenterBehaviorReturn } from '../../behaviors/PresenterBehaviorReturn.js';
import type { AsyncCommand } from '../../commands/AsyncCommand.js';
import type { Command } from '../../commands/Command.js';
import { createAsyncCommand } from '../../commands/createAsyncCommand.js';
import { createCommand } from '../../commands/createCommand.js';
import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { IViewItemAction } from '../interfaces/IViewItemAction.js';
import type { IViewItemActionable } from '../interfaces/IViewItemActionable.js';
import type { IViewItemActionRegistry } from '../interfaces/IViewItemActionRegistry.js';
import type { IViewItemActionSelection } from '../interfaces/IViewItemActionSelection.js';

// #endregion

/**
 * Creates the ViewItemActionable presenter behavior for a registry and error handling strategy.
 *
 * @remarks
 * The returned behavior adds generic, registry-backed item actions to a mentionable presenter. Both
 * resolvers run once per presenter while its fields initialize, so an adapter may resolve them from
 * the active injection context. A failing action is reported to the error handler instead of
 * rejecting. Adapters export the result as `ViewItemActionable`.
 *
 * @public
 * @param resolveRegistry - Returns the registry a new presenter reads its actions from.
 * @param resolveErrorHandler - Returns the handler that receives errors thrown by executed actions.
 * @returns The ViewItemActionable behavior.
 */
export function defineViewItemActionable(
    resolveRegistry: () => IViewItemActionRegistry,
    resolveErrorHandler: () => (error: unknown) => void,
): <T extends PresenterBehaviorReturn<PresenterBehaviorBase, IMentionable>>(
    base: T,
) => PresenterBehaviorReturn<T, IViewItemActionable> {
    return <T extends PresenterBehaviorReturn<PresenterBehaviorBase, IMentionable>>(
        base: T,
    ): PresenterBehaviorReturn<T, IViewItemActionable> => {
        abstract class ViewItemActionablePresenter extends base implements IViewItemActionable {
            // #region Fields

            private readonly _registry: IViewItemActionRegistry = resolveRegistry();
            private readonly _handleError: (error: unknown) => void = resolveErrorHandler();
            private readonly _openViewItemActionCommand: Command<string> = createCommand<string>(
                this.reactivity,
                (actionId) => {
                    const action = this._registry.resolve(actionId);

                    if (action?.isAvailable()) {
                        action.open?.();
                    }
                },
            );
            private readonly _executeViewItemActionCommand: AsyncCommand<IViewItemActionSelection> =
                createAsyncCommand<IViewItemActionSelection>(this.reactivity, async (selection) => {
                    const action = this._registry.resolve(selection.actionId);

                    if (!action?.isAvailable()) {
                        return;
                    }

                    if (action.choices) {
                        const choice = action
                            .choices()
                            .find((item) => item.id === selection.choiceId);

                        if (!choice || choice.disabled) {
                            return;
                        }
                    } else if (selection.choiceId !== undefined) {
                        return;
                    }

                    const resource = this.getViewMentionSource()
                        ?.items()
                        .find((item) => item.resourceId === selection.resourceId);

                    if (!resource) {
                        return;
                    }

                    try {
                        await action.execute(resource, selection.choiceId);
                    } catch (error: unknown) {
                        this._handleError(error);
                    }
                });

            // #endregion

            // #region Properties

            /**
             * @inheritdoc
             *
             * @public
             * @readonly
             */
            public get viewItemActions(): ReadonlySignal<ReadonlyArray<IViewItemAction>> {
                return this._registry.available;
            }

            /**
             * @inheritdoc
             *
             * @public
             * @readonly
             */
            public get openViewItemActionCommand(): Command<string> {
                return this._openViewItemActionCommand;
            }

            /**
             * @inheritdoc
             *
             * @public
             * @readonly
             */
            public get executeViewItemActionCommand(): AsyncCommand<IViewItemActionSelection> {
                return this._executeViewItemActionCommand;
            }

            // #endregion

            // #region Methods

            /**
             * Prefetches every available action after the presenter initializes.
             *
             * @public
             * @override
             */
            public override initialize(): void {
                super.initialize();

                for (const action of this.viewItemActions()) {
                    action.prefetch?.();
                }
            }

            // #endregion
        }

        return ViewItemActionablePresenter as PresenterBehaviorReturn<T, IViewItemActionable>;
    };
}
