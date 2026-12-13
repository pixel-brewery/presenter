// #region Imports

import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, defineComponent, h, nextTick, shallowRef, type App } from 'vue';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { injectViewPresenter } from './injectViewPresenter.js';
import { useViewPresenter } from './useViewPresenter.js';

// #endregion

class OrderViewPresenter extends ViewPresenter {}

describe('useViewPresenter', () => {
    let app: App | undefined;

    afterEach(() => {
        app?.unmount();
        app = undefined;
    });

    it('initializes the presenter on mount, provides it to descendants and disposes it on unmount', async () => {
        const visible = shallowRef(true);
        const host = document.createElement('div');
        let created: OrderViewPresenter | undefined;
        let initializedDuringSetup: boolean | undefined;
        let injected: OrderViewPresenter | undefined;
        const Child = defineComponent({
            setup: () => {
                injected = injectViewPresenter<OrderViewPresenter>();

                return () => h('span');
            },
        });
        const OrderView = defineComponent({
            setup: () => {
                created = useViewPresenter(() => new OrderViewPresenter());
                initializedDuringSetup = created.initialized();

                return () => h(Child);
            },
        });

        app = createApp(
            defineComponent({ setup: () => () => (visible.value ? h(OrderView) : null) }),
        );
        app.mount(host);

        expect(initializedDuringSetup).toBe(false);
        expect(created?.initialized()).toBe(true);
        expect(injected).toBe(created);

        const dispose = vi.spyOn(created as OrderViewPresenter, 'dispose');
        visible.value = false;
        await nextTick();

        expect(created?.disposed()).toBe(true);
        expect(dispose).toHaveBeenCalledTimes(1);
    });

    it('does not dispose a presenter twice when it was disposed before its component unmounted', () => {
        const host = document.createElement('div');
        let created: OrderViewPresenter | undefined;

        app = createApp(
            defineComponent({
                setup: () => {
                    created = useViewPresenter(() => new OrderViewPresenter());

                    return () => h('span');
                },
            }),
        );
        app.mount(host);
        created?.dispose();

        const dispose = vi.spyOn(created as OrderViewPresenter, 'dispose');
        app.unmount();
        app = undefined;

        expect(dispose).not.toHaveBeenCalled();
    });

    it('rejects a call outside a component setup function', () => {
        expect(() => useViewPresenter(() => new OrderViewPresenter())).toThrowError(
            /^useViewPresenter: /,
        );
    });
});
