// #region Imports

import type { ReadonlySignal } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { h, render, type ComponentChild } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useSignalValue } from './useSignalValue.js';

// #endregion

let container: HTMLElement;
let renderCount = 0;

function Counter(props: { readonly count: ReadonlySignal<number> }): ComponentChild {
    renderCount += 1;

    return h('output', null, String(useSignalValue(props.count)));
}

function DirectCounter(props: { readonly count: ReadonlySignal<number> }): ComponentChild {
    renderCount += 1;

    return h('output', null, String(props.count()));
}

describe('useSignalValue', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
        renderCount = 0;
    });

    afterEach(() => {
        render(null, container);
        container.remove();
    });

    it('re-renders the component when the signal changes', async () => {
        // Arrange
        const count = preactReactivity.signal(1);
        await act(() => render(h(Counter, { count: count.asReadonly() }), container));

        // Act
        await act(() => count.set(2));

        // Assert
        expect(container.textContent).toBe('2');
        expect(renderCount).toBe(2);
    });

    it('re-renders when a computed signal derived from presenter state changes', async () => {
        // Arrange
        const items = preactReactivity.signal<ReadonlyArray<string>>([]);
        const itemCount = preactReactivity.computed(() => items().length);
        await act(() => render(h(Counter, { count: itemCount }), container));

        // Act
        await act(() => items.set(['a', 'b', 'c']));

        // Assert
        expect(container.textContent).toBe('3');
    });

    it('follows a replacement signal and ignores the previous one', async () => {
        // Arrange
        const first = preactReactivity.signal(1);
        const second = preactReactivity.signal(10);
        await act(() => render(h(Counter, { count: first.asReadonly() }), container));
        await act(() => render(h(Counter, { count: second.asReadonly() }), container));
        const rendersAfterSwap = renderCount;

        // Act
        await act(() => first.set(2));
        const afterPreviousChanged = container.textContent;
        await act(() => second.set(11));

        // Assert
        expect(afterPreviousChanged).toBe('10');
        expect(container.textContent).toBe('11');
        expect(renderCount).toBe(rendersAfterSwap + 1);
    });

    it('stops re-rendering after unmount', async () => {
        // Arrange
        const count = preactReactivity.signal(1);
        await act(() => render(h(Counter, { count: count.asReadonly() }), container));
        await act(() => render(null, container));
        const rendersAfterUnmount = renderCount;

        // Act
        await act(() => count.set(2));

        // Assert
        expect(renderCount).toBe(rendersAfterUnmount);
    });

    it('loads the @preact/signals render integration, so a direct signal read in render is tracked too', async () => {
        // Arrange
        const count = preactReactivity.signal(1);
        await act(() => render(h(DirectCounter, { count: count.asReadonly() }), container));

        // Act
        await act(() => count.set(5));

        // Assert
        expect(container.textContent).toBe('5');
    });
});
