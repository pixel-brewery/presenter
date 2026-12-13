// #region Imports

import { Lockable, type AsyncCommand } from '@pixel-brewery/presenter-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, defineComponent, h, nextTick, type App } from 'vue';
import { asyncCommand } from '../../commands/asyncCommand.js';
import { ViewPresenter } from './ViewPresenter.js';

// #endregion

class OrderViewPresenter extends Lockable(ViewPresenter) {
    private readonly _selectedId = this.reactivity.signal<string | null>(null);
    private _finishSave: () => void = () => undefined;

    public readonly selectedId = this._selectedId.asReadonly();
    public readonly saveCommand: AsyncCommand<void> = asyncCommand<void>(
        () => new Promise<void>((resolve) => (this._finishSave = resolve)),
        undefined,
        this.loadingRef,
    );

    public finishSave(): void {
        this._finishSave();
    }

    public load(work: Promise<void>): Promise<void> {
        return this.withLoading(() => work);
    }
}

describe('ViewPresenter', () => {
    let app: App | undefined;

    afterEach(() => {
        app?.unmount();
        app = undefined;
    });

    it('creates its lifecycle state on the Vue reactivity', () => {
        const presenter = new OrderViewPresenter();

        presenter.initialize();
        presenter.dispose();

        expect(presenter.initialized()).toBe(true);
        expect(presenter.disposed()).toBe(true);
    });

    it('feeds isLoading from an asynchronous command bound to the presenter loading reference', async () => {
        const presenter = new OrderViewPresenter();

        presenter.saveCommand.execute();

        expect(presenter.isLoading()).toBe(true);

        presenter.finishSave();
        await vi.waitFor(() => expect(presenter.isLoading()).toBe(false));
    });

    it('re-renders a component that reads presenter and behavior signals', async () => {
        const presenter = new OrderViewPresenter();
        const host = document.createElement('div');
        let finishLoad: () => void = () => undefined;
        let finishSave: () => void = () => undefined;

        app = createApp(
            defineComponent({
                setup: () => () =>
                    h(
                        'output',
                        `${presenter.isLoading() ? 'loading' : 'idle'}|${presenter.isLocked() ? 'locked' : 'open'}`,
                    ),
            }),
        );
        app.mount(host);

        expect(host.textContent).toBe('idle|open');

        const loading = presenter.load(new Promise<void>((resolve) => (finishLoad = resolve)));
        const saving = presenter.runLocked(
            () => new Promise<void>((resolve) => (finishSave = resolve)),
        );
        await nextTick();

        expect(host.textContent).toBe('loading|locked');

        finishLoad();
        finishSave();
        await Promise.all([loading, saving]);
        await nextTick();

        expect(host.textContent).toBe('idle|open');
    });
});
