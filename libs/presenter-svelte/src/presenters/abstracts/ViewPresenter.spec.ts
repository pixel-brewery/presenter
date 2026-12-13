// #region Imports

import { Lockable } from '@pixel-brewery/presenter-core';
import { flushSync, mount, unmount } from 'svelte';
import SignalReader from '../../reactivity/SignalReader.svelte';
import { svelteReactivity } from '../../reactivity/svelteReactivity.js';
import { ViewPresenter } from './ViewPresenter.js';

// #endregion

class OrderViewPresenter extends Lockable(ViewPresenter) {
    public load(operation: () => Promise<void>): Promise<void> {
        return this.withLoading(operation);
    }

    public get ownReactivity(): unknown {
        return this.reactivity;
    }
}

describe('ViewPresenter', () => {
    it('creates its state on the Svelte reactivity', () => {
        const presenter = new OrderViewPresenter();

        expect(presenter.ownReactivity).toBe(svelteReactivity);
    });

    it('re-renders a component while a tracked operation runs', async () => {
        const presenter = new OrderViewPresenter();
        const target = document.createElement('div');
        const component = mount(SignalReader, { target, props: { read: presenter.isLoading } });
        let finish!: () => void;

        flushSync();
        const loading = presenter.load(() => new Promise<void>((resolve) => (finish = resolve)));
        flushSync();
        const whileLoading = target.querySelector('output')?.textContent;
        finish();
        await loading;
        flushSync();

        expect(whileLoading).toBe('true');
        expect(target.querySelector('output')?.textContent).toBe('false');

        void unmount(component);
    });

    it('re-renders a component while a behavior holds its lock', async () => {
        const presenter = new OrderViewPresenter();
        const target = document.createElement('div');
        const component = mount(SignalReader, {
            target,
            props: { read: presenter.isInteractionLocked },
        });
        let release!: () => void;

        flushSync();
        const locked = presenter.runLocked(
            () => new Promise<void>((resolve) => (release = resolve)),
        );
        flushSync();
        const whileLocked = target.querySelector('output')?.textContent;
        release();
        await locked;
        flushSync();

        expect(whileLocked).toBe('true');
        expect(target.querySelector('output')?.textContent).toBe('false');

        void unmount(component);
    });
});
