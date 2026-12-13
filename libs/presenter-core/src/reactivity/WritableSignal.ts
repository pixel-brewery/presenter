// #region Imports

import type { IReactiveTypes } from './interfaces/IReactiveTypes.js';
import type { ISignalKind } from './interfaces/ISignalKind.js';
import type { IWritableSignal } from './interfaces/IWritableSignal.js';

// #endregion

/**
 * The writable signal type of the active adapter.
 *
 * @remarks
 * Resolves to the adapter type registered in `IReactiveTypes` or to {@link IWritableSignal}.
 *
 * @public
 * @typeParam T - The value type.
 */
export type WritableSignal<T> = IReactiveTypes extends {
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
      })['writableSignal']
    : IWritableSignal<T>;
