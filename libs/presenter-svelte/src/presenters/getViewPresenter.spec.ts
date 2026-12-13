// #region Imports

import { flushSync, mount, unmount } from 'svelte';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { getViewPresenter } from './getViewPresenter.js';
import PresenterProvider from './PresenterProvider.svelte';
import PresenterStatus from './PresenterStatus.svelte';

// #endregion

class OrderViewPresenter extends ViewPresenter {}

describe('getViewPresenter', () => {
    it('resolves the presenter provided by an ancestor', () => {
        const presenter = new OrderViewPresenter();
        const target = document.createElement('div');
        const component = mount(PresenterProvider, { target, props: { presenter } });

        flushSync();
        presenter.initialize();
        flushSync();

        expect(target.querySelector('output[name="initialized"]')?.textContent).toBe('true');

        void unmount(component);
    });

    it('fails with a clear error when no ancestor provided a presenter', () => {
        const target = document.createElement('div');

        expect(() => mount(PresenterStatus, { target })).toThrow(
            'getViewPresenter: no view presenter was provided',
        );
    });

    it('fails outside component initialization', () => {
        expect(() => getViewPresenter()).toThrow();
    });
});
