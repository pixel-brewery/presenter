// #region Imports

import { inject, Injectable } from '@angular/core';
import { ViewItemActionRegistry as PortableViewItemActionRegistry } from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';
import { VIEW_ITEM_ACTIONS } from './VIEW_ITEM_ACTIONS.js';

// #endregion

/**
 * Resolves the actions contributed by enabled frontend features through {@link VIEW_ITEM_ACTIONS}.
 *
 * @public
 */
@Injectable({ providedIn: 'root' })
export class ViewItemActionRegistry extends PortableViewItemActionRegistry {
    // #region Ctor

    /**
     * Constructs a new instance of the `ViewItemActionRegistry` class.
     *
     * @public
     * @throws Error when a contributed action is malformed or its identifier is duplicated.
     */
    public constructor() {
        super(angularReactivity, inject(VIEW_ITEM_ACTIONS, { optional: true }) ?? []);
    }

    // #endregion
}
