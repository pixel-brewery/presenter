// #region Imports

import type { IViewMentionOption } from '../../mentions/interfaces/IViewMentionOption.js';
import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { IViewItemActionChoice } from './IViewItemActionChoice.js';

// #endregion

/**
 * A feature-owned action for an item supplied by the current view.
 *
 * @public
 */
export interface IViewItemAction {
    // #region Properties

    /**
     * Stable, unique identifier of the action.
     *
     * @public
     * @readonly
     */
    readonly id: string;

    /**
     * Menu position; lower values come first, ties are ordered by `id`.
     *
     * @public
     * @readonly
     */
    readonly order: number;

    /**
     * Translation key of the action label.
     *
     * @public
     * @readonly
     */
    readonly labelKey: string;

    /**
     * Optional translation key of a longer description.
     *
     * @public
     * @readonly
     */
    readonly descriptionKey?: string;

    /**
     * Name of the icon shown with the action.
     *
     * @public
     * @readonly
     */
    readonly iconName: string;

    /**
     * Whether the action is currently offered.
     *
     * @public
     * @readonly
     */
    readonly isAvailable: ReadonlySignal<boolean>;

    /**
     * Optional dynamic choices; when present, an execution must name one enabled choice.
     *
     * @public
     * @readonly
     */
    readonly choices?: ReadonlySignal<ReadonlyArray<IViewItemActionChoice>>;

    // #endregion

    // #region Methods

    /**
     * Optional hook that runs when the action menu entry is opened.
     *
     * @public
     */
    open?(): void;

    /**
     * Optional hook that warms caches after the owning presenter initializes.
     *
     * @public
     */
    prefetch?(): void;

    /**
     * Runs the action for one view item.
     *
     * @public
     * @param resource - The view item the action applies to.
     * @param choiceId - The selected choice, when the action offers choices.
     * @returns Nothing, or a promise that settles when the action completes.
     */
    execute(resource: IViewMentionOption, choiceId?: string): void | Promise<void>;

    // #endregion
}
