// #region Imports

import { readLocationPath } from '@pixel-brewery/presenter-browser';
import { ViewMentionRegistry } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Application-wide mention registry that selects sources by the current browser location.
 *
 * @remarks
 * Presenters composed with {@link Mentionable} register here while they are initialized. The path is
 * read from `location.pathname` on every query, so client-side routers that update the history work
 * without an extra binding; outside a browser the path is empty.
 *
 * @public
 */
export const viewMentionRegistry: ViewMentionRegistry = new ViewMentionRegistry(readLocationPath);
