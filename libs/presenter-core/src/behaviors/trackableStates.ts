// #region Imports

import type { ITrackable } from './interfaces/ITrackable.js';
import type { ITrackableState } from './interfaces/ITrackableState.js';

// #endregion

/**
 * Weak registry of the tracked models configured through `withUndoRedo`, keyed by their presenter.
 *
 * @internal
 */
export const trackableStates: WeakMap<ITrackable, ITrackableState> = new WeakMap<
    ITrackable,
    ITrackableState
>();
