// #region Imports

import { flushSync, mount, unmount } from 'svelte';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import PresenterProvider from './PresenterProvider.svelte';

// #endregion

class OrderViewPresenter extends ViewPresenter {}

describe('setViewPresenter', () => {
    it('shares the presenter without taking over its lifecycle', () => {
        const presenter = new OrderViewPresenter();
        const target = document.createElement('div');
        const component = mount(PresenterProvider, { target, props: { presenter } });

        flushSync();
        const initializedWhileMounted = presenter.initialized();
        void unmount(component);

        expect(initializedWhileMounted).toBe(false);
        expect(presenter.disposed()).toBe(false);
    });
});
