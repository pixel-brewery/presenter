// #region Imports

import type { ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import { act, createElement, StrictMode, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useSignalValue } from '../signals/useSignalValue.js';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { useViewPresenter } from './useViewPresenter.js';

// #endregion

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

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
let root: Root;
let created: Array<CounterViewPresenter>;
let rendered: CounterViewPresenter | undefined;

function CounterView(): ReactElement {
    const presenter = useViewPresenter(() => {
        const instance = new CounterViewPresenter();

        created.push(instance);

        return instance;
    });

    rendered = presenter;

    return createElement(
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
        root = createRoot(container);
        created = [];
        rendered = undefined;
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
    });

    it('initializes the presenter on mount and keeps it across re-renders', () => {
        // Arrange
        act(() => root.render(createElement(CounterView)));
        const mounted = currentPresenter();

        // Act
        act(() => mounted.increment());

        // Assert
        expect(currentPresenter()).toBe(mounted);
        expect(mounted.initialized()).toBe(true);
        expect(container.textContent).toBe('1:true');
        expect(created).toHaveLength(1);
    });

    it('disposes the presenter on unmount', () => {
        // Arrange
        act(() => root.render(createElement(CounterView)));
        const mounted = currentPresenter();

        // Act
        act(() => root.render(null));

        // Assert
        expect(mounted.disposed()).toBe(true);
    });

    describe('under StrictMode', () => {
        it('replaces the presenter disposed by the simulated unmount and renders the live one', () => {
            // Arrange
            act(() => root.render(createElement(StrictMode, null, createElement(CounterView))));
            const live = currentPresenter();

            // Act
            act(() => live.increment());

            // Assert
            expect(live.initialized()).toBe(true);
            expect(live.disposed()).toBe(false);
            expect(
                created.filter((presenter) => presenter.initialized() && !presenter.disposed()),
            ).toEqual([live]);
            expect(
                created.some((presenter) => presenter.initialized() && presenter.disposed()),
            ).toBe(true);
            expect(container.textContent).toBe('1:true');
        });

        it('disposes every initialized presenter after the final unmount', () => {
            // Arrange
            act(() => root.render(createElement(StrictMode, null, createElement(CounterView))));

            // Act
            act(() => root.render(null));

            // Assert
            expect(
                created.filter((presenter) => presenter.initialized() && !presenter.disposed()),
            ).toEqual([]);
        });
    });
});
