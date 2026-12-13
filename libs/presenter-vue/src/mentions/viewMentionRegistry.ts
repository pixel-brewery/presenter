// #region Imports

import { readLocationPath } from '@pixel-brewery/presenter-browser';
import { ViewMentionRegistry } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Application-wide mention registry that selects sources by the browser location path.
 *
 * @remarks
 * Every presenter composed with {@link Mentionable} registers with this instance while it is
 * initialized. The path is read from `location.pathname` on each query, so both Vue Router history
 * navigation and plain links are followed.
 *
 * @public
 */
export const viewMentionRegistry: ViewMentionRegistry = new ViewMentionRegistry(readLocationPath);
