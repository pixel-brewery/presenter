// #region Imports

import type { ReadonlySignal, WritableSignal } from '@pixel-brewery/presenter-core';
import { act, createElement, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useSignalValue } from '../signals/useSignalValue.js';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { useViewPresenter } from './useViewPresenter.js';
import { useViewPresenterContext } from './useViewPresenterContext.js';
import { ViewPresenterProvider } from './ViewPresenterProvider.js';

// #endregion

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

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
let root: Root;
let owner: OrderViewPresenter | undefined;

function OrderTitleView(): ReactElement {
    const presenter = useViewPresenterContext<OrderViewPresenter>();

    return createElement('h1', null, useSignalValue(presenter.title));
}

function OrderView(): ReactElement {
    const presenter = useViewPresenter(() => new OrderViewPresenter());

    owner = presenter;

    return createElement(ViewPresenterProvider, { presenter }, createElement(OrderTitleView));
}

describe('ViewPresenterProvider', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
        root = createRoot(container);
        owner = undefined;
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
    });

    it('hands the View presenter to a child View that follows its state', () => {
        // Arrange
        act(() => root.render(createElement(OrderView)));

        // Act
        act(() => owner?.rename('Order 2'));

        // Assert
        expect(container.querySelector('h1')?.textContent).toBe('Order 2');
    });
});
