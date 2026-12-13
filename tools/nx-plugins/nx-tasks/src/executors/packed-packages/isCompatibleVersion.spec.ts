// #region Imports
import { describe, expect, it } from 'vitest';
import { isCompatibleVersion } from './isCompatibleVersion.js';
// #endregion

describe('isCompatibleVersion', () => {
    it.each([
        ['1.15.0', '1.15.0'],
        ['^1.15.0', '1.15.0'],
        ['^1.14.2', '1.15.0'],
        ['^10.25.0 || ^11.0.0', '11.3.0'],
        ['^0.4.1', '0.4.3'],
    ])('admits the root pin %s for %s', (range, pin) => {
        expect(isCompatibleVersion(range, pin)).toBe(true);
    });

    it.each([
        ['^1.16.0', '1.15.0'],
        ['^2.0.0', '1.15.0'],
        ['1.15.1', '1.15.0'],
        ['^0.4.1', '0.5.0'],
        ['^0.0.1', '0.0.2'],
        ['>=1.0.0', '1.15.0'],
        ['workspace:*', '1.15.0'],
        ['^1.15.0', undefined],
        ['^1.15.0', '^1.15.0'],
    ])('rejects range %s for root pin %s', (range, pin) => {
        expect(isCompatibleVersion(range, pin)).toBe(false);
    });
});
