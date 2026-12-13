// #region Imports

import { disposeViewPresenter, type IViewPresenter } from '@pixel-brewery/presenter-core';
import { getCurrentInstance, onMounted, onScopeDispose } from 'vue';
import { provideViewPresenter } from './provideViewPresenter.js';

// #endregion

/**
 * Creates the presenter of a View component and binds it to the component's lifecycle.
 *
 * @remarks
 * The factory runs once, synchronously, during `setup`. The presenter is provided to descendants
 * ({@link injectViewPresenter}), initialized in `onMounted` and disposed through
 * `disposeViewPresenter` when the component's effect scope stops on unmount, which also covers a
 * component that unmounts before it mounted. Disposal runs at most once, even when the View or a
 * behavior disposed the presenter already.
 *
 * @public
 * @typeParam T - The concrete presenter type.
 * @param factory - Creates the presenter, for example `() => new OrderViewPresenter(api)`.
 * @returns The presenter owned by the current component.
 * @throws Error when called outside a component's `setup`.
 *
 * @example
 * ```typescript
 * const OrderView = defineComponent({
 *     setup() {
 *         const presenter = useViewPresenter(() => new OrderViewPresenter());
 *
 *         return { presenter };
 *     },
 * });
 * ```
 */
export function useViewPresenter<T extends IViewPresenter>(factory: () => T): T {
    if (!getCurrentInstance()) {
        throw new Error('useViewPresenter: call it synchronously from a component setup function.');
    }

    const presenter = factory();

    provideViewPresenter(presenter);
    onMounted(() => presenter.initialize());
    onScopeDispose(() => disposeViewPresenter(presenter));

    return presenter;
}
