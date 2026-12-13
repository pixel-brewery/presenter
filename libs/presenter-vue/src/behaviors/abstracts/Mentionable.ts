// #region Imports

import {
    defineMentionable,
    type IMentionable,
    type PresenterBehaviorBase,
    type PresenterBehaviorReturn,
} from '@pixel-brewery/presenter-core';
import { viewMentionRegistry } from '../../mentions/viewMentionRegistry.js';

// #endregion

/**
 * Registers a presenter's mention source with {@link viewMentionRegistry} for the duration of its
 * initialized lifecycle.
 *
 * @remarks
 * The registration is replaced on every `initialize()` and released on `dispose()`.
 *
 * @public
 *
 * @example
 * ```typescript
 * class OrderViewPresenter extends Mentionable(ViewPresenter) {
 *     public override getViewMentionSource(): IViewMentionSource | null {
 *         return { viewKey: 'orders', routePrefix: '/orders', items: () => this.mentions() };
 *     }
 * }
 * ```
 */
export const Mentionable: <T extends PresenterBehaviorBase>(
    base: T,
) => PresenterBehaviorReturn<T, IMentionable> = defineMentionable(() => viewMentionRegistry);
