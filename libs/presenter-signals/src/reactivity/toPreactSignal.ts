// #region Imports

import type { ReadonlySignal } from '@pixel-brewery/presenter-core';
import type { ReadonlySignal as PreactReadonlySignal } from '@preact/signals-core';

// #endregion

const SOURCE: unique symbol = Symbol.for('@pixel-brewery/presenter-signals.source');

/**
 * Returns the Preact signal behind a signal created by `preactReactivity`.
 *
 * @remarks
 * Use it to pass presenter state to APIs that expect a Preact signal, for example the `@preact/signals`
 * JSX text binding or `effect` subscriptions in an adapter.
 *
 * @public
 * @typeParam T - The value type.
 * @param signal - A signal created by `preactReactivity`.
 * @returns The underlying Preact signal.
 * @throws Error when the signal was not created by `preactReactivity`.
 */
export function toPreactSignal<T>(signal: ReadonlySignal<T>): PreactReadonlySignal<T> {
    const source = (signal as unknown as Record<symbol, PreactReadonlySignal<T> | undefined>)[
        SOURCE
    ];

    if (source === undefined) {
        throw new Error('toPreactSignal: the signal was not created by preactReactivity.');
    }

    return source;
}
