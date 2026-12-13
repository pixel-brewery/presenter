// #region Imports

import { inject } from '@angular/core';
import {
    defineMentionable,
    type IMentionable,
    type PresenterBehaviorBase,
    type PresenterBehaviorReturn,
} from '@pixel-brewery/presenter-core';
import { ViewMentionRegistry } from '../mentions/ViewMentionRegistry.js';

// #endregion

/**
 * Registers a presenter's mention source with the root {@link ViewMentionRegistry} for the duration
 * of its initialized lifecycle.
 *
 * @remarks
 * The registry is injected while the presenter is constructed, so the presenter must be created in an
 * injection context.
 *
 * @public
 * @param base - The presenter class to extend.
 * @returns An abstract class that additionally implements {@link IMentionable}.
 */
export const Mentionable: <T extends PresenterBehaviorBase>(
    base: T,
) => PresenterBehaviorReturn<T, IMentionable> = defineMentionable(() =>
    inject(ViewMentionRegistry),
);
