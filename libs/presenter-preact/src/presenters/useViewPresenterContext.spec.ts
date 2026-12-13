// #region Imports

import { h, render, type ComponentChild } from 'preact';
import { describe, expect, it } from 'vitest';
import { useViewPresenterContext } from './useViewPresenterContext.js';

// #endregion

function OrphanView(): ComponentChild {
    useViewPresenterContext();

    return h('span', null);
}

describe('useViewPresenterContext', () => {
    it('throws a descriptive error outside a ViewPresenterProvider', () => {
        // Arrange
        const container = document.createElement('div');

        // Act
        const renderOrphan = (): void => render(h(OrphanView, null), container);

        // Assert
        expect(renderOrphan).toThrow(
            /^useViewPresenterContext: no ViewPresenterProvider encloses this component/,
        );
    });
});
