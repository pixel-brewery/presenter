// #region Imports

import { disposeViewPresenter, type IViewPresenter } from '@pixel-brewery/presenter-core';
import { useEffect, useRef, useState } from 'preact/hooks';

// #endregion

/**
 * Creates the presenter of a View component once per component instance and drives its lifecycle:
 * `initialize()` on mount and `disposeViewPresenter()` on unmount.
 *
 * @remarks
 * A disposed presenter cannot be initialized again, because it aborted its work and released its
 * subscriptions. When the mount effect runs again after its cleanup (for example under hot module
 * replacement or a React-compatible StrictMode through `preact/compat`), the hook therefore creates a
 * fresh presenter with the latest `factory`, initializes it and re-renders the component with it.
 * The factory runs during render, so it must be free of side effects. Start work in `initialize()`.
 *
 * @public
 * @typeParam TPresenter - The concrete presenter type.
 * @param factory - Creates a new, uninitialized presenter.
 * @returns The presenter currently owned by the component.
 *
 * @example
 * ```typescript
 * const presenter = useViewPresenter(() => new CounterViewPresenter());
 * ```
 */
export function useViewPresenter<TPresenter extends IViewPresenter>(
    factory: () => TPresenter,
): TPresenter {
    const [presenter, setPresenter] = useState<TPresenter>(factory);
    const owned = useRef<TPresenter>(presenter);
    const latestFactory = useRef<() => TPresenter>(factory);

    useEffect(() => {
        latestFactory.current = factory;
    });

    useEffect(() => {
        let active = owned.current;

        if (active.disposed()) {
            const replacement = latestFactory.current();

            active = replacement;
            owned.current = replacement;
            setPresenter(() => replacement);
        }

        active.initialize();

        return (): void => {
            disposeViewPresenter(active);
        };
    }, []);

    return presenter;
}
