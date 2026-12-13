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
 * Registers a presenter's mention source with {@link viewMentionRegistry} while it is initialized.
 *
 * @remarks
 * `initialize()` registers the source returned by `getViewMentionSource()`, replacing an earlier
 * registration; `dispose()` releases it.
 *
 * @public
 *
 * @example
 * ```typescript
 * class OrderViewPresenter extends Mentionable(ViewPresenter) {
 *     public getViewMentionSource(): IViewMentionSource | null {
 *         return { viewKey: 'orders', routePrefix: '/orders', items: () => this.mentions() };
 *     }
 * }
 * ```
 */
export const Mentionable: <T extends PresenterBehaviorBase>(
    base: T,
) => PresenterBehaviorReturn<T, IMentionable> = defineMentionable(() => viewMentionRegistry);
