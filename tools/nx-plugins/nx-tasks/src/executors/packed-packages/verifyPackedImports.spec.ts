// #region Imports
import { describe, expect, it } from 'vitest';
import type { IPackedPackageDefinition } from './interfaces/IPackedPackageDefinition.js';
import type { IPackedPackageManifest } from './interfaces/IPackedPackageManifest.js';
import { verifyPackedImports } from './verifyPackedImports.js';
// #endregion

const core: IPackedPackageDefinition = {
    name: '@pixel-brewery/presenter-core',
    directory: 'libs/presenter-core',
    sdkDependencies: [],
    externals: ['rxjs'],
    runtime: true,
};
const coreManifest: IPackedPackageManifest = {
    name: core.name,
    version: '0.1.0',
    peerDependencies: { rxjs: '^7.8.0' },
};
const vue: IPackedPackageDefinition = {
    name: '@pixel-brewery/presenter-vue',
    directory: 'libs/presenter-vue',
    sdkDependencies: ['@pixel-brewery/presenter-browser', '@pixel-brewery/presenter-core'],
    externals: ['rxjs', 'vue'],
    runtime: false,
};
const vueManifest: IPackedPackageManifest = {
    name: vue.name,
    version: '0.1.0',
    dependencies: {
        '@pixel-brewery/presenter-browser': '0.1.0',
        '@pixel-brewery/presenter-core': '0.1.0',
        '@pixel-brewery/presenter-signals': '0.1.0',
    },
    peerDependencies: { rxjs: '^7.8.0', vue: '^3.5.0', react: '^19.0.0' },
};

describe('verifyPackedImports', () => {
    it('accepts relative owners and explicitly permitted external peers', () => {
        // Arrange
        const text =
            "export { Observable } from 'rxjs'; import type { Local } from './interfaces/Local.js';";
        // Act and Assert
        expect(() =>
            verifyPackedImports(core, coreManifest, 'dist/index.d.ts', text),
        ).not.toThrow();
    });

    it('accepts inward workspace packages and the adapter framework', () => {
        // Arrange
        const text =
            "import { shallowRef } from 'vue'; export * from '@pixel-brewery/presenter-core'; import '@pixel-brewery/presenter-browser';";
        // Act and Assert
        expect(() => verifyPackedImports(vue, vueManifest, 'dist/index.js', text)).not.toThrow();
    });

    it.each([
        "import { readFile } from 'node:fs';",
        "export { readFile } from 'fs';",
        "const crypto = import('node:crypto');",
        "type Socket = import('node:net').Socket;",
        "/// <reference types='node' />\nexport interface Portable {}",
        "import { Component } from '@angular/core';",
        "export { createUndoRedo } from '@pixel-brewery/presenter-signals';",
        "export { Hidden } from '../../outside.js';",
        "import '/workspace/alias.js';",
    ])('rejects a shipped portable boundary violation: %s', (text) => {
        // Arrange and Act
        const act = (): void => verifyPackedImports(core, coreManifest, 'dist/index.js', text);
        // Assert
        expect(act).toThrow();
    });

    it('rejects a declared but unpermitted framework or outward workspace package', () => {
        // Arrange and Act
        const react = (): void =>
            verifyPackedImports(vue, vueManifest, 'dist/index.js', "import 'react';");
        const signals = (): void =>
            verifyPackedImports(
                vue,
                vueManifest,
                'dist/index.js',
                "import '@pixel-brewery/presenter-signals';",
            );
        // Assert
        expect(react).toThrow('not a permitted external dependency');
        expect(signals).toThrow('outside the allowed package graph');
    });
});
