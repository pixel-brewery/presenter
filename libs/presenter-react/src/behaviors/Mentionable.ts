// #region Imports

import {
    defineMentionable,
    type IMentionable,
    type PresenterBehaviorBase,
    type PresenterBehaviorReturn,
} from '@pixel-brewery/presenter-core';
import { viewMentionRegistry } from '../mentions/viewMentionRegistry.js';

// #endregion

/**
 * Registers a presenter's mention source with {@link viewMentionRegistry} for the duration of its
 * initialized lifecycle.
 *
 * @remarks
 * The presenter implements `getViewMentionSource()`; `initialize()` registers the source and
 * `dispose()` releases it.
 *
 * @public
 *
 * @example
 * ```typescript
 * class OrdersViewPresenter extends Mentionable(ViewPresenter) {
 *     public getViewMentionSource(): IViewMentionSource {
 *         return { viewKey: 'orders', routePrefix: '/orders', items: () => this.orderMentions() };
 *     }
 * }
 * ```
 */
export const Mentionable: <T extends PresenterBehaviorBase>(
    base: T,
) => PresenterBehaviorReturn<T, IMentionable> = defineMentionable(() => viewMentionRegistry);
