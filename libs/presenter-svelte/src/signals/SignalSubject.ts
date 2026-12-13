// #region Imports

import { SignalSubject as CoreSignalSubject } from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';

// #endregion

/**
 * Holds its latest value as a Svelte-tracked signal and synchronously notifies subscribers.
 *
 * @public
 * @typeParam T - The emitted value type.
 */
export class SignalSubject<T> extends CoreSignalSubject<T> {
    // #region Ctor

    /**
     * Creates a subject with an optional initial value.
     *
     * @public
     * @param initial - The value replayed to new subscribers; `undefined` is not replayed.
     */
    public constructor(initial?: T) {
        super(svelteReactivity, initial);
    }

    // #endregion
}
