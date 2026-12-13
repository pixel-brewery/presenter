// #region Imports

import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { act, createElement, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { ReadonlySignal } from '@pixel-brewery/presenter-core';
import { useSignalValue } from './useSignalValue.js';

// #endregion

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLElement;
let root: Root;
let renderCount = 0;

function Counter(props: { readonly count: ReadonlySignal<number> }): ReactElement {
    renderCount += 1;

    return createElement('output', null, String(useSignalValue(props.count)));
}

describe('useSignalValue', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
        root = createRoot(container);
        renderCount = 0;
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
    });

    it('re-renders the component when the signal changes', () => {
        // Arrange
        const count = preactReactivity.signal(1);
        act(() => root.render(createElement(Counter, { count: count.asReadonly() })));

        // Act
        act(() => count.set(2));

        // Assert
        expect(container.textContent).toBe('2');
        expect(renderCount).toBe(2);
    });

    it('re-renders when a computed signal derived from presenter state changes', () => {
        // Arrange
        const items = preactReactivity.signal<ReadonlyArray<string>>([]);
        const itemCount = preactReactivity.computed(() => items().length);
        act(() => root.render(createElement(Counter, { count: itemCount })));

        // Act
        act(() => items.set(['a', 'b', 'c']));

        // Assert
        expect(container.textContent).toBe('3');
    });

    it('follows a replacement signal and ignores the previous one', () => {
        // Arrange
        const first = preactReactivity.signal(1);
        const second = preactReactivity.signal(10);
        act(() => root.render(createElement(Counter, { count: first.asReadonly() })));
        act(() => root.render(createElement(Counter, { count: second.asReadonly() })));
        const rendersAfterSwap = renderCount;

        // Act
        act(() => first.set(2));
        const afterPreviousChanged = container.textContent;
        act(() => second.set(11));

        // Assert
        expect(afterPreviousChanged).toBe('10');
        expect(container.textContent).toBe('11');
        expect(renderCount).toBe(rendersAfterSwap + 1);
    });

    it('stops re-rendering after unmount', () => {
        // Arrange
        const count = preactReactivity.signal(1);
        act(() => root.render(createElement(Counter, { count: count.asReadonly() })));
        act(() => root.render(null));
        const rendersAfterUnmount = renderCount;

        // Act
        act(() => count.set(2));

        // Assert
        expect(renderCount).toBe(rendersAfterUnmount);
    });
});
