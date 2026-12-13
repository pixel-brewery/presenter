// #region Imports

import { afterEach, describe, expect, it } from 'vitest';
import { createApp, defineComponent, h, type App } from 'vue';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { injectViewPresenter } from './injectViewPresenter.js';
import { provideViewPresenter } from './provideViewPresenter.js';

// #endregion

class OrderViewPresenter extends ViewPresenter {}

describe('injectViewPresenter', () => {
    let app: App | undefined;

    afterEach(() => {
        app?.unmount();
        app = undefined;
    });

    it('resolves the presenter of the nearest providing ancestor', () => {
        const outer = new OrderViewPresenter();
        const inner = new OrderViewPresenter();
        let resolved: OrderViewPresenter | undefined;
        const Leaf = defineComponent({
            setup: () => {
                resolved = injectViewPresenter<OrderViewPresenter>();

                return () => h('span');
            },
        });
        const Inner = defineComponent({
            setup: () => {
                provideViewPresenter(inner);

                return () => h(Leaf);
            },
        });

        app = createApp(
            defineComponent({
                setup: () => {
                    provideViewPresenter(outer);

                    return () => h(Inner);
                },
            }),
        );
        app.mount(document.createElement('div'));

        expect(resolved).toBe(inner);
    });

    it('fails clearly when no ancestor provided a presenter', () => {
        const errors: Array<unknown> = [];

        app = createApp(
            defineComponent({
                setup: () => {
                    injectViewPresenter();

                    return () => h('span');
                },
            }),
        );
        app.config.errorHandler = (error): void => {
            errors.push(error);
        };
        app.mount(document.createElement('div'));

        expect(errors).toHaveLength(1);
        expect((errors[0] as Error).message).toMatch(
            /^injectViewPresenter: no ancestor component provided a presenter/,
        );
    });

    it('rejects a call outside a component setup function', () => {
        expect(() => injectViewPresenter()).toThrowError(
            /^injectViewPresenter: call it synchronously/,
        );
    });
});
