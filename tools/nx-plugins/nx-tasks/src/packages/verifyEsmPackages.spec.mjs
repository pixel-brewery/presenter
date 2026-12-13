// #region Imports
import { expect, it } from 'vitest';
import { verifyEsmPackage } from './verifyEsmPackages.mjs';
// #endregion

const name = '@pixel-brewery/presenter-example';
const repository = { url: 'https://github.com/pixel-brewery/presenter.git' };
const manifest = {
    name,
    repository,
    version: '0.1.0',
    type: 'module',
    sideEffects: false,
    license: 'MIT',
};
const exports = {
    './package.json': './package.json',
    '.': { types: './dist/index.d.ts', import: './dist/index.js' },
};

it('accepts the built ESM entry with its declarations and license notice', () => {
    const files = new Set(['LICENSE', 'package.json', 'dist/index.js', 'dist/index.d.ts']);

    expect(() =>
        verifyEsmPackage(
            { name, manifest, entryPoints: ['.'] },
            { ...manifest, exports },
            (filename) => files.has(filename),
        ),
    ).not.toThrow();
});

it('rejects an entry whose declarations were omitted from the archive', () => {
    const files = new Set(['LICENSE', 'package.json', 'dist/index.js']);

    expect(() =>
        verifyEsmPackage(
            { name, manifest, entryPoints: ['.'] },
            { ...manifest, exports },
            (filename) => files.has(filename),
        ),
    ).toThrow('. has a missing or invalid types file');
});
