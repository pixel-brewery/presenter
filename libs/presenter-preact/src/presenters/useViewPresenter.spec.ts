// #region Imports

import type { ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import { h, render, type ComponentChild } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useSignalValue } from '../signals/useSignalValue.js';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { useViewPresenter } from './useViewPresenter.js';

// #endregion

class CounterViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _count: WritableSignal<number> = this.reactivity.signal(0);

    // #endregion

    // #region Properties

    public get count(): ReadonlySignal<number> {
        return this._count.asReadonly();
    }

    // #endregion

    // #region Methods

    public increment(): void {
        this._count.update((value) => value + 1);
    }

    // #endregion
}

let container: HTMLElement;
let created: Array<CounterViewPresenter>;
let rendered: CounterViewPresenter | undefined;

function CounterView(): ComponentChild {
    const presenter = useViewPresenter(() => {
        const instance = new CounterViewPresenter();

        created.push(instance);

        return instance;
    });

    rendered = presenter;

    return h(
        'output',
        null,
        `${useSignalValue(presenter.count)}:${useSignalValue(presenter.initialized)}`,
    );
}

function currentPresenter(): CounterViewPresenter {
    if (rendered === undefined) {
        throw new Error('CounterView has not rendered.');
    }

    return rendered;
}

describe('useViewPresenter', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
        created = [];
        rendered = undefined;
    });

    afterEach(() => {
        render(null, container);
        container.remove();
    });

    it('initializes the presenter on mount and keeps it across re-renders', async () => {
        // Arrange
        await act(() => render(h(CounterView, null), container));
        const mounted = currentPresenter();

        // Act
        await act(() => mounted.increment());

        // Assert
        expect(currentPresenter()).toBe(mounted);
        expect(mounted.initialized()).toBe(true);
        expect(container.textContent).toBe('1:true');
        expect(created).toHaveLength(1);
    });

    it('disposes the presenter on unmount', async () => {
        // Arrange
        await act(() => render(h(CounterView, null), container));
        const mounted = currentPresenter();

        // Act
        await act(() => render(null, container));

        // Assert
        expect(mounted.disposed()).toBe(true);
    });

    it('creates a separate presenter for every component instance', async () => {
        // Act
        await act(() =>
            render(h('div', null, h(CounterView, null), h(CounterView, null)), container),
        );

        // Assert
        expect(created).toHaveLength(2);
        expect(created[0]).not.toBe(created[1]);
        expect(created.every((presenter) => presenter.initialized())).toBe(true);
    });
});
