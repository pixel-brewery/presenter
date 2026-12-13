// #region Imports

import { Location } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { ViewMentionRegistry as PortableViewMentionRegistry } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Tracks active presenter contributions and selects mentions for the current Angular route.
 *
 * @public
 */
@Injectable({ providedIn: 'root' })
export class ViewMentionRegistry extends PortableViewMentionRegistry {
    // #region Ctor

    /**
     * Constructs a new instance of the `ViewMentionRegistry` class.
     *
     * @public
     */
    public constructor() {
        const location = inject(Location);

        super(() => location.path());
    }

    // #endregion
}
