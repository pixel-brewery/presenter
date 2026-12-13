// #region Imports

import type { ReadonlySignal } from '@pixel-brewery/presenter-core';
import { effect, untracked } from '@preact/signals';
import { useEffect, useRef, useState } from 'preact/hooks';

// #endregion

/**
 * Reads a presenter signal during render and re-renders the component whenever its value changes.
 *
 * @remarks
 * Loading this adapter loads `@preact/signals`, whose render integration already tracks a signal that
 * a component reads during render. This hook is the explicit form that does not depend on that
 * integration: it reads the value untracked and owns a Preact Signals `effect` per signal, which
 * re-renders the component when the value differs from the rendered one, including a change between
 * render and subscription. Passing another signal replaces the subscription.
 *
 * @public
 * @typeParam T - The value type.
 * @param signal - A signal created by the Preact Signals reactivity, for example a presenter getter or a command's `canExecute`.
 * @returns The current value of the signal.
 *
 * @example
 * ```typescript
 * const count = useSignalValue(presenter.count);
 * ```
 */
export function useSignalValue<T>(signal: ReadonlySignal<T>): T {
    const [, setRevision] = useState(0);
    const value = untracked(signal);
    const rendered = useRef<T>(value);

    rendered.current = value;

    useEffect(
        () =>
            effect(() => {
                if (!Object.is(signal(), rendered.current)) {
                    setRevision((revision) => revision + 1);
                }
            }),
        [signal],
    );

    return value;
}
