// #region Imports

import { disposeViewPresenter, type IViewPresenter } from '@pixel-brewery/presenter-core';
import { onDestroy, onMount, untrack } from 'svelte';
import { setViewPresenter } from './setViewPresenter.js';

// #endregion

/**
 * Creates the view presenter of the current component and binds it to the component's lifecycle.
 *
 * @remarks
 * Call it during component initialization. The factory runs once, outside Svelte's dependency
 * tracking. The presenter is provided to descendants through {@link getViewPresenter}, initialized
 * when the component mounts and disposed through `disposeViewPresenter` when it is destroyed, so a
 * presenter that was already disposed is left untouched. During server rendering the presenter is
 * never initialized.
 *
 * @public
 * @typeParam T - The presenter type.
 * @param factory - Creates the presenter owned by this component instance.
 * @returns The presenter.
 * @throws Error from Svelte when called outside component initialization.
 *
 * @example
 * ```svelte
 * <script lang="ts">
 *     const presenter = useViewPresenter(() => new OrderViewPresenter());
 * </script>
 *
 * {#if presenter.isLoading()}<progress></progress>{/if}
 * ```
 */
export function useViewPresenter<T extends IViewPresenter>(factory: () => T): T {
    const presenter = untrack(factory);

    setViewPresenter(presenter);
    onMount(() => {
        presenter.initialize();
    });
    onDestroy(() => {
        disposeViewPresenter(presenter);
    });

    return presenter;
}
