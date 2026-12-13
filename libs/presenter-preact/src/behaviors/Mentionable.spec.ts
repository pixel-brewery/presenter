// #region Imports

import type { IViewMentionOption, IViewMentionSource } from '@pixel-brewery/presenter-core';
import { afterEach, describe, expect, it } from 'vitest';
import { viewMentionRegistry } from '../mentions/viewMentionRegistry.js';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { Mentionable } from './Mentionable.js';

// #endregion

const ORDER: IViewMentionOption = {
    resourceType: 'order',
    resourceId: 'order-1',
    label: 'Order 1',
    icon: 'receipt',
    descriptionKey: 'orders.mention',
};

class OrdersViewPresenter extends Mentionable(ViewPresenter) {
    // #region Methods

    public override getViewMentionSource(): IViewMentionSource {
        return { viewKey: 'orders', routePrefix: '/orders', items: () => [ORDER] };
    }

    // #endregion
}

describe('Mentionable', () => {
    afterEach(() => {
        window.history.replaceState(null, '', '/');
    });

    it('registers the source with the browser-location registry while initialized', () => {
        // Arrange
        window.history.replaceState(null, '', '/orders/42');
        const presenter = new OrdersViewPresenter();

        // Act
        presenter.initialize();

        // Assert
        expect(viewMentionRegistry.activeViewKey).toBe('orders');
        expect(viewMentionRegistry.items('order')).toEqual([ORDER]);
        presenter.dispose();
    });

    it('releases the source on dispose', () => {
        // Arrange
        window.history.replaceState(null, '', '/orders');
        const presenter = new OrdersViewPresenter();
        presenter.initialize();

        // Act
        presenter.dispose();

        // Assert
        expect(viewMentionRegistry.activeViewKey).toBeNull();
    });

    it('selects no source outside its route prefix', () => {
        // Arrange
        window.history.replaceState(null, '', '/customers');
        const presenter = new OrdersViewPresenter();

        // Act
        presenter.initialize();

        // Assert
        expect(viewMentionRegistry.items('order')).toEqual([]);
        presenter.dispose();
    });
});
