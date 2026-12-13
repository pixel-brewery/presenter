// #region Imports

import type { ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import { h, render, type ComponentChild } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useSignalValue } from '../signals/useSignalValue.js';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { useViewPresenter } from './useViewPresenter.js';
import { useViewPresenterContext } from './useViewPresenterContext.js';
import { ViewPresenterProvider } from './ViewPresenterProvider.js';

// #endregion

class OrderViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _title: WritableSignal<string> = this.reactivity.signal('Order 1');

    // #endregion

    // #region Properties

    public get title(): ReadonlySignal<string> {
        return this._title.asReadonly();
    }

    // #endregion

    // #region Methods

    public rename(title: string): void {
        this._title.set(title);
    }

    // #endregion
}

let container: HTMLElement;
let owner: OrderViewPresenter | undefined;

function OrderTitleView(): ComponentChild {
    const presenter = useViewPresenterContext<OrderViewPresenter>();

    return h('h1', null, useSignalValue(presenter.title));
}

function OrderView(): ComponentChild {
    const presenter = useViewPresenter(() => new OrderViewPresenter());

    owner = presenter;

    return h(ViewPresenterProvider, { presenter }, h(OrderTitleView, null));
}

describe('ViewPresenterProvider', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
        owner = undefined;
    });

    afterEach(() => {
        render(null, container);
        container.remove();
    });

    it('hands the View presenter to a child View that follows its state', async () => {
        // Arrange
        await act(() => render(h(OrderView, null), container));

        // Act
        await act(() => owner?.rename('Order 2'));

        // Assert
        expect(container.querySelector('h1')?.textContent).toBe('Order 2');
    });
});
