// #region Imports

import type { IViewMentionOption, IViewMentionSource } from '@pixel-brewery/presenter-core';
import { afterEach, describe, expect, it } from 'vitest';
import { viewMentionRegistry } from '../../mentions/viewMentionRegistry.js';
import { ViewPresenter } from '../../presenters/abstracts/ViewPresenter.js';
import { Mentionable } from './Mentionable.js';

// #endregion

const order: IViewMentionOption = {
    resourceType: 'order',
    resourceId: 'order-1',
    label: 'Order 1001',
    icon: 'receipt',
    descriptionKey: 'orders.mention',
};

class OrderViewPresenter extends Mentionable(ViewPresenter) {
    public override getViewMentionSource(): IViewMentionSource | null {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => [order] };
    }
}

describe('Mentionable', () => {
    afterEach(() => {
        history.replaceState(null, '', '/');
    });

    it('registers its source with the application registry while initialized', () => {
        const presenter = new OrderViewPresenter();
        history.replaceState(null, '', '/orders/order-1?tab=items');

        expect(viewMentionRegistry.activeViewKey).toBeNull();

        presenter.initialize();

        expect(viewMentionRegistry.activeViewKey).toBe('orders');
        expect(viewMentionRegistry.items('1001')).toEqual([order]);

        presenter.dispose();

        expect(viewMentionRegistry.activeViewKey).toBeNull();
    });

    it('selects sources by the current browser location path', () => {
        const presenter = new OrderViewPresenter();
        presenter.initialize();
        history.replaceState(null, '', '/customers');

        expect(viewMentionRegistry.activeViewKey).toBeNull();

        presenter.dispose();
    });
});
