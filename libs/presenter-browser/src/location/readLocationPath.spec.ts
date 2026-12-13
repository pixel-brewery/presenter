// #region Imports

import { afterEach, describe, expect, it, vi } from 'vitest';
import { readLocationPath } from './readLocationPath.js';

// #endregion

describe('readLocationPath', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        history.replaceState(null, '', '/');
    });

    it('reads the path of the current browser location', () => {
        // Arrange
        history.pushState(null, '', '/orders/42?page=3#notes');

        // Act
        const actual = readLocationPath();

        // Assert
        expect(actual).toBe('/orders/42');
    });

    it('follows a navigation that happened after an earlier read', () => {
        // Arrange
        history.pushState(null, '', '/orders');
        readLocationPath();
        history.pushState(null, '', '/customers/7');

        // Act
        const actual = readLocationPath();

        // Assert
        expect(actual).toBe('/customers/7');
    });

    it('returns an empty path where no browser location exists', () => {
        // Arrange
        vi.stubGlobal('location', undefined);

        // Act
        const actual = readLocationPath();

        // Assert
        expect(actual).toBe('');
    });
});
