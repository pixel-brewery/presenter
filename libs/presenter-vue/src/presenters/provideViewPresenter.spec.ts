// #region Imports

import { describe, expect, it } from 'vitest';
import { createApp, defineComponent, h } from 'vue';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { provideViewPresenter } from './provideViewPresenter.js';

// #endregion

class OrderViewPresenter extends ViewPresenter {}

describe('provideViewPresenter', () => {
    it('provides without driving the presenter lifecycle', () => {
        const presenter = new OrderViewPresenter();
        const app = createApp(
            defineComponent({
                setup: () => {
                    provideViewPresenter(presenter);

                    return () => h('span');
                },
            }),
        );

        app.mount(document.createElement('div'));
        app.unmount();

        expect(presenter.initialized()).toBe(false);
        expect(presenter.disposed()).toBe(false);
    });

    it('rejects a call outside a component setup function', () => {
        expect(() => provideViewPresenter(new OrderViewPresenter())).toThrowError(
            /^provideViewPresenter: /,
        );
    });
});
