// #region Imports

import { readLocationPath } from '@pixel-brewery/presenter-browser';
import { ViewMentionRegistry } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Application-wide mention registry that selects sources by the current browser location path.
 *
 * @remarks
 * {@link Mentionable} presenters register with this instance while they are initialized. Mention
 * pickers read `viewMentionRegistry.items(query)`.
 *
 * @public
 */
export const viewMentionRegistry: ViewMentionRegistry = new ViewMentionRegistry(readLocationPath);
