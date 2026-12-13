// #region Imports

import { SignalSubject as CoreSignalSubject } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Holds its latest value in a Preact signal and synchronously notifies subscribers.
 *
 * @remarks
 * Binds the core `SignalSubject` to the Preact Signals reactivity, so `asReadonly()` can be read with
 * {@link useSignalValue}. Subjects derived through `pipe` share the same reactivity.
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
        super(preactReactivity, initial);
    }

    // #endregion
}
