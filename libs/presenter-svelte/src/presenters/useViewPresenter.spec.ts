// #region Imports

import { flushSync, mount, unmount } from 'svelte';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import PresenterView from './PresenterView.svelte';

// #endregion

class OrderViewPresenter extends ViewPresenter {
    public startLoading(): void {
        this.loading(true);
    }
}

function output(target: HTMLElement, name: string): string | null {
    return target.querySelector(`output[name="${name}"]`)?.textContent ?? null;
}

describe('useViewPresenter', () => {
    it('creates the presenter once and initializes it on mount', () => {
        const presenter = new OrderViewPresenter();
        const factory = vi.fn(() => presenter);
        const target = document.createElement('div');
        const component = mount(PresenterView, { target, props: { factory } });

        flushSync();

        expect(factory).toHaveBeenCalledTimes(1);
        expect(presenter.initialized()).toBe(true);
        expect(output(target, 'initialized')).toBe('true');

        void unmount(component);
    });

    it('provides the presenter to descendant components', () => {
        const presenter = new OrderViewPresenter();
        const target = document.createElement('div');
        const component = mount(PresenterView, { target, props: { factory: () => presenter } });

        flushSync();
        presenter.startLoading();
        flushSync();

        expect(output(target, 'loading')).toBe('true');

        void unmount(component);
    });

    it('disposes the presenter when the component is destroyed', () => {
        const presenter = new OrderViewPresenter();
        const target = document.createElement('div');
        const component = mount(PresenterView, { target, props: { factory: () => presenter } });

        flushSync();
        void unmount(component);

        expect(presenter.disposed()).toBe(true);
    });

    it('does not dispose a presenter that was already disposed', () => {
        const presenter = new OrderViewPresenter();
        const dispose = vi.spyOn(presenter, 'dispose');
        const target = document.createElement('div');
        const component = mount(PresenterView, { target, props: { factory: () => presenter } });

        flushSync();
        presenter.dispose();
        void unmount(component);

        expect(dispose).toHaveBeenCalledTimes(1);
    });
});
