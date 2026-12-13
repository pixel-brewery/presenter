// #region Imports

import { SignalSubject as CoreSignalSubject } from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Subject whose latest value is a Vue-reactive signal and that synchronously notifies subscribers.
 *
 * @remarks
 * Operators applied through `pipe` derive further subjects on the same Vue reactivity.
 *
 * @public
 * @typeParam T - The emitted value type.
 */
export class SignalSubject<T> extends CoreSignalSubject<T> {
    // #region Ctor

    /**
     * Constructs a new instance of the `SignalSubject` class.
     *
     * @public
     * @param initial - The value replayed to new subscribers; `undefined` is not replayed.
     */
    public constructor(initial?: T) {
        super(vueReactivity, initial);
    }

    // #endregion
}
