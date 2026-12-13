// #region Imports

import type { IViewMentionSource } from '../../mentions/interfaces/IViewMentionSource.js';
import type { IViewMentionRegistry } from '../../mentions/interfaces/IViewMentionRegistry.js';
import type { IMentionable } from '../interfaces/IMentionable.js';
import type { PresenterBehaviorBase } from '../PresenterBehaviorBase.js';
import type { PresenterBehaviorReturn } from '../PresenterBehaviorReturn.js';

// #endregion

/**
 * Creates the Mentionable presenter behavior for a registry resolution strategy.
 *
 * @remarks
 * The returned behavior registers a presenter's mention source for the duration of its initialized
 * lifecycle. `resolveRegistry` runs once per presenter while its fields initialize, so an adapter may
 * resolve the registry from the active injection context. Adapters export the result as `Mentionable`.
 *
 * @public
 * @param resolveRegistry - Returns the registry a new presenter registers with.
 * @returns The Mentionable behavior.
 */
export function defineMentionable(
    resolveRegistry: () => IViewMentionRegistry,
): <T extends PresenterBehaviorBase>(base: T) => PresenterBehaviorReturn<T, IMentionable> {
    return <T extends PresenterBehaviorBase>(base: T): PresenterBehaviorReturn<T, IMentionable> => {
        abstract class MentionablePresenter extends base implements IMentionable {
            // #region Fields

            private readonly _viewMentionRegistry: IViewMentionRegistry = resolveRegistry();
            private _unregisterViewMentionSource: (() => void) | undefined = undefined;

            // #endregion

            // #region Methods

            /**
             * @inheritdoc
             *
             * @public
             * @abstract
             * @returns The mention source of the current view, or `null` when it offers none.
             */
            public abstract getViewMentionSource(): IViewMentionSource | null;

            /**
             * Replaces any earlier registration with the source for the current view.
             *
             * @public
             * @override
             */
            public override initialize(): void {
                super.initialize();
                this._unregisterViewMentionSource?.();

                const source = this.getViewMentionSource();

                this._unregisterViewMentionSource = source
                    ? this._viewMentionRegistry.register(source)
                    : undefined;
            }

            /**
             * Releases the source before disposing the presenter.
             *
             * @public
             * @override
             */
            public override dispose(): void {
                this._unregisterViewMentionSource?.();
                this._unregisterViewMentionSource = undefined;

                super.dispose();
            }

            // #endregion
        }

        return MentionablePresenter as PresenterBehaviorReturn<T, IMentionable>;
    };
}
