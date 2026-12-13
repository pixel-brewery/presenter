// #region Imports

import { SignalSubject as PortableSignalSubject } from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Holds its latest value as an Angular signal and synchronously notifies subscribers.
 *
 * @public
 * @typeParam T - The emitted value type.
 */
export class SignalSubject<T> extends PortableSignalSubject<T> {
    // #region Ctor

    /**
     * Creates a subject with an optional initial value.
     *
     * @public
     * @param initial - The value replayed to new subscribers; `undefined` is not replayed.
     */
    public constructor(initial?: T) {
        super(angularReactivity, initial);
    }

    // #endregion
}
