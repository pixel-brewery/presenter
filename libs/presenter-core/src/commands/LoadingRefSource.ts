// #region Imports

import type { LoadingRef } from '../refs/LoadingRef.js';

// #endregion

/**
 * Where an asynchronous command reports its loading state: a {@link LoadingRef} itself or an owner that
 * exposes one. Inside a presenter pass its protected `loadingRef`: `asyncCommand(handler, gate, this.loadingRef)`.
 *
 * @public
 */
export type LoadingRefSource =
    | LoadingRef
    | {
          /**
           * The loading reference the owner reports through.
           *
           * @public
           */
          readonly loadingRef: LoadingRef;
      };
