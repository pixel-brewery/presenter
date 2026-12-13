// #region Imports
import { describe, expect, it } from 'vitest';
import type { IPackedPackageDefinition } from './interfaces/IPackedPackageDefinition.js';
import type { IPackedPackageManifest } from './interfaces/IPackedPackageManifest.js';
import { verifyPackedManifest } from './verifyPackedManifest.js';
// #endregion

const definition: IPackedPackageDefinition = {
    name: '@pixel-brewery/presenter-signals',
    directory: 'libs/presenter-signals',
    sdkDependencies: ['@pixel-brewery/presenter-core'],
    externals: ['@preact/signals-core'],
    runtime: true,
};
const pins = { '@preact/signals-core': '1.15.0' };
const files = [
    'package/package.json',
    'package/LICENSE',
    'package/dist/index.js',
    'package/dist/index.d.ts',
];
const manifest: IPackedPackageManifest = {
    name: definition.name,
    version: '0.1.0',
    type: 'module',
    license: 'MIT',
    files: ['dist', 'LICENSE'],
    exports: {
        '.': { types: './dist/index.d.ts', import: './dist/index.js' },
        './package.json': './package.json',
    },
    dependencies: { '@pixel-brewery/presenter-core': '0.1.0', '@preact/signals-core': '^1.15.0' },
};

describe('verifyPackedManifest', () => {
    it('covers executable, declaration and JSON exports of an actual explicit inventory', () => {
        // Arrange
        const input = structuredClone(manifest);
        // Act
        const entries = verifyPackedManifest(definition, input, files, pins);
        // Assert
        expect(entries).toEqual([
            { specifier: definition.name, json: false, runtime: true },
            { specifier: definition.name + '/package.json', json: true, runtime: false },
        ]);
        expect(input).toEqual(manifest);
    });

    it('accepts npm root-anchored file globs when actual exports and license are packed', () => {
        // Arrange
        const changed = { ...manifest, files: ['/dist/**', '/LICENSE', '!**/*.tsbuildinfo'] };
        // Act
        const entries = verifyPackedManifest(definition, changed, files, pins);
        // Assert
        expect(entries).toHaveLength(2);
    });

    it('accepts the release changelog that npm always packs', () => {
        // Arrange
        const withChangelog = [...files, 'package/CHANGELOG.md'];
        // Act
        const entries = verifyPackedManifest(definition, manifest, withChangelog, pins);
        // Assert
        expect(entries).toHaveLength(2);
    });

    it('rejects packed sources outside the published boundary', () => {
        // Arrange
        const withSource = [...files, 'package/src/index.ts'];
        // Act
        const verify = () => verifyPackedManifest(definition, manifest, withSource, pins);
        // Assert
        expect(verify).toThrow('Unexpected published source: src/index.ts');
    });

    it.each([
        ['missing LICENSE', files.filter((file) => !file.endsWith('/LICENSE'))],
        ['missing declaration target', files.filter((file) => !file.endsWith('.d.ts'))],
        ['missing runtime output', files.filter((file) => !file.endsWith('.js'))],
        ['unbuilt source publication', [...files, 'package/src/index.ts']],
        ['workspace local state', [...files, 'package/dist/tsconfig.lib.tsbuildinfo']],
        ['archive traversal', [...files, 'package/../outside.js']],
    ])('rejects %s before consumer installation', (_name, inventory) => {
        // Arrange and Act
        const act = (): unknown => verifyPackedManifest(definition, manifest, inventory, pins);
        // Assert
        expect(act).toThrow();
    });

    it.each([
        ['workspace protocol', { '@pixel-brewery/presenter-core': 'workspace:*' }],
        [
            'range excluding the root pin',
            { '@pixel-brewery/presenter-core': '0.1.0', '@preact/signals-core': '^1.16.0' },
        ],
        ['unpermitted external', { '@pixel-brewery/presenter-core': '0.1.0', zod: '4.6.7' }],
        [
            'outward workspace package',
            {
                '@pixel-brewery/presenter-core': '0.1.0',
                '@pixel-brewery/presenter-browser': '0.1.0',
            },
        ],
        ['missing inward workspace package', { '@preact/signals-core': '^1.15.0' }],
    ])('rejects a %s in the published manifest', (_name, dependencies) => {
        // Arrange
        const changed = { ...manifest, dependencies };
        // Act and Assert
        expect(() => verifyPackedManifest(definition, changed, files, pins)).toThrow();
    });

    it('rejects peers outside the permitted externals', () => {
        // Arrange
        const changed = { ...manifest, peerDependencies: { react: '^19.0.0' } };
        // Act and Assert
        expect(() => verifyPackedManifest(definition, changed, files, pins)).toThrow(
            'Peer react is not a permitted external',
        );
    });

    it('requires the actual declaration and ESM files for every subpath', () => {
        // Arrange
        const changed = {
            ...manifest,
            exports: {
                ...manifest.exports,
                './missing': { types: './dist/missing.d.ts', import: './dist/missing.js' },
            },
        };
        // Act and Assert
        expect(() => verifyPackedManifest(definition, changed, files, pins)).toThrow(
            'Missing packed export target',
        );
    });

    it('rejects an artifact exposing metadata without any usable API', () => {
        // Arrange
        const changed = { ...manifest, exports: { './package.json': './package.json' } };
        // Act and Assert
        expect(() => verifyPackedManifest(definition, changed, files, pins)).toThrow(
            'Publish API entries',
        );
    });
});
