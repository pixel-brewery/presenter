// #region Imports

import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { Command } from '../../commands/Command.js';

// #endregion

/**
 * Contract of the Pageable presenter behavior: the paging window a data query needs and the
 * command a paginator binds to.
 *
 * @public
 */
export interface IPageable {
    // #region Properties

    /**
     * Number of items to skip for the current page.
     *
     * @public
     */
    readonly skip: ReadonlySignal<number>;

    /**
     * Number of items per page.
     *
     * @public
     */
    readonly take: ReadonlySignal<number>;

    /**
     * Total number of items available, as reported by {@link IPageable.setTotal}.
     *
     * @public
     */
    readonly total: ReadonlySignal<number>;

    /**
     * Current page, counted from one.
     *
     * @public
     */
    readonly currentPage: ReadonlySignal<number>;

    /**
     * Command a paginator executes when the page changes.
     *
     * @remarks
     * Accepts a one-based page number, an object carrying a zero-based `pageIndex`, or a custom
     * event whose `detail` carries one. Anything else is ignored, so an unrecognised event cannot
     * move the presenter to an undefined page.
     *
     * @public
     */
    readonly pageChangedCommand: Command<unknown>;

    // #endregion

    // #region Methods

    /**
     * Runs after the page changed. Override to reload the data for the new window.
     *
     * @remarks
     * Public because TypeScript mixins cannot declare protected extension points. It is a subclass
     * extension point — do not call it from a template.
     *
     * @public
     */
    onPageChanged(): void;

    /**
     * Reports how many items exist in total.
     *
     * @param value - The new total.
     *
     * @public
     */
    setTotal(value: number): void;

    /**
     * Returns to the first page, for example after a filter changed.
     *
     * @public
     */
    resetPage(): void;

    // #endregion
}
