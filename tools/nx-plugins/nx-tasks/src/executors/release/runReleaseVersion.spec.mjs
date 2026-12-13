// #region Imports
import { describe, expect, it } from 'vitest';
import { resolveReleaseVersion } from './runReleaseVersion.mjs';
// #endregion

describe('resolveReleaseVersion', () => {
    it('publishes the version on disk as the first release instead of incrementing it', () => {
        // Act
        const result = resolveReleaseVersion({
            specifier: 'patch',
            tagged: false,
            diskVersion: '0.1.0',
        });
        // Assert
        expect(result).toEqual({ specifier: '0.1.0', firstRelease: true });
    });

    it('increments from the latest release tag once one is merged', () => {
        // Act
        const result = resolveReleaseVersion({
            specifier: 'minor',
            tagged: true,
            diskVersion: '0.1.0',
        });
        // Assert
        expect(result).toEqual({ specifier: 'minor', firstRelease: false });
    });

    it('keeps an explicitly requested exact version, also for the first release', () => {
        // Act
        const result = resolveReleaseVersion({
            specifier: '1.0.0',
            tagged: false,
            diskVersion: '0.1.0',
        });
        // Assert
        expect(result).toEqual({ specifier: '1.0.0', firstRelease: true });
    });

    it('previews the first release on demand even after a tag exists', () => {
        // Act
        const result = resolveReleaseVersion({
            tagged: true,
            forceFirstRelease: true,
            diskVersion: '0.1.0',
        });
        // Assert
        expect(result).toEqual({ specifier: '0.1.0', firstRelease: true });
    });

    it.each([
        { specifier: 'prerelease', diskVersion: '0.1.0' },
        { specifier: '1.0.0-rc.1', diskVersion: '0.1.0' },
        { specifier: 'patch', diskVersion: undefined },
    ])('rejects $specifier with disk version $diskVersion', (input) => {
        // Act and Assert
        expect(() => resolveReleaseVersion({ ...input, tagged: false })).toThrow();
    });
});
