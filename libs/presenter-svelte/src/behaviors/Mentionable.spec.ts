// #region Imports

import type { IViewMentionOption, IViewMentionSource } from '@pixel-brewery/presenter-core';
import { viewMentionRegistry } from '../mentions/viewMentionRegistry.js';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { Mentionable } from './Mentionable.js';

// #endregion

const ORDER: IViewMentionOption = {
    resourceType: 'order',
    resourceId: 'o-1',
    label: 'Order 1',
    icon: 'receipt',
    descriptionKey: 'orders.mention',
};

class OrderViewPresenter extends Mentionable(ViewPresenter) {
    public override getViewMentionSource(): IViewMentionSource | null {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => [ORDER] };
    }
}

describe('Mentionable', () => {
    beforeEach(() => {
        history.pushState({}, '', '/orders/o-1?tab=details');
    });

    afterEach(() => {
        history.pushState({}, '', '/');
    });

    it('registers the mention source with the browser-location registry while initialized', () => {
        const presenter = new OrderViewPresenter();

        presenter.initialize();

        expect(viewMentionRegistry.activeViewKey).toBe('orders');
        expect(viewMentionRegistry.items('order')).toEqual([ORDER]);

        presenter.dispose();
    });

    it('releases the source when the presenter is disposed', () => {
        const presenter = new OrderViewPresenter();

        presenter.initialize();
        presenter.dispose();

        expect(viewMentionRegistry.activeViewKey).toBeNull();
    });

    it('selects no source outside the route prefix', () => {
        const presenter = new OrderViewPresenter();

        presenter.initialize();
        history.pushState({}, '', '/customers');

        expect(viewMentionRegistry.items('')).toEqual([]);

        presenter.dispose();
    });
});
