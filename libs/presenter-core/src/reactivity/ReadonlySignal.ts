// #region Imports

import type { IReactiveTypes } from './interfaces/IReactiveTypes.js';
import type { IReadonlySignal } from './interfaces/IReadonlySignal.js';
import type { ISignalKind } from './interfaces/ISignalKind.js';

// #endregion

/**
 * The read-only signal type of the active adapter.
 *
 * @remarks
 * Resolves to the adapter type registered in `IReactiveTypes` or to {@link IReadonlySignal}.
 *
 * @public
 * @typeParam T - The value type.
 */
export type ReadonlySignal<T> = IReactiveTypes extends {
    /**
     * The signal kind registered by the active adapter.
     *
     * @public
     */
    readonly signalKind: infer TKind extends ISignalKind;
}
    ? (TKind & {
          /**
           * The value type applied to the registered signal kind.
           *
           * @public
           */
          readonly value: T;
      })['readonlySignal']
    : IReadonlySignal<T>;
