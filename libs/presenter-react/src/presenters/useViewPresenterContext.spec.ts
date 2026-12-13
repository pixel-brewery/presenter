// #region Imports

import { act, createElement, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useViewPresenterContext } from './useViewPresenterContext.js';

// #endregion

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLElement;
let root: Root;

function OrphanView(): ReactElement {
    useViewPresenterContext();

    return createElement('span');
}

describe('useViewPresenterContext', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
        root = createRoot(container);
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
    });

    it('throws a descriptive error outside a ViewPresenterProvider', () => {
        // Act
        const renderOrphan = (): void => act(() => root.render(createElement(OrphanView)));

        // Assert
        expect(renderOrphan).toThrow(
            /^useViewPresenterContext: no ViewPresenterProvider encloses this component/,
        );
    });
});
