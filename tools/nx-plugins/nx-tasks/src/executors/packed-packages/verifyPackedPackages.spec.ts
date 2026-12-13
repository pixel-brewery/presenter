// #region Imports
import { execFile } from 'node:child_process';
import {
    mkdir,
    mkdtemp,
    readdir,
    readFile,
    realpath,
    rm,
    symlink,
    writeFile,
} from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { promisify } from 'node:util';
import ts from 'typescript';
import { afterEach, describe, expect, it } from 'vitest';
import type { IPackedCommandRunner } from './interfaces/IPackedCommandRunner.js';
import type { IPackedPackageManifest } from './interfaces/IPackedPackageManifest.js';
import type { IPackedPackagesOptions } from './interfaces/IPackedPackagesOptions.js';
import { verifyPackedPackages } from './verifyPackedPackages.js';
// #endregion

const options: IPackedPackagesOptions = {
    consumerPackages: ['@types/node'],
    packages: [
        {
            name: '@pixel-brewery/presenter-core',
            directory: 'libs/presenter-core',
            sdkDependencies: [],
            externals: ['rxjs'],
            runtime: true,
        },
        {
            name: '@pixel-brewery/presenter-browser',
            directory: 'libs/presenter-browser',
            sdkDependencies: ['@pixel-brewery/presenter-core'],
            externals: [],
            runtime: false,
        },
    ],
};
const realCompiler = join(
    dirname(createRequire(import.meta.url).resolve('typescript/package.json')),
    'bin',
    'tsc',
);
const roots: string[] = [];

async function fixture(
    settings: {
        failInstall?: boolean;
        linkPackage?: boolean;
        brokenDeclaration?: boolean;
        compilerVersion?: string;
    } = {},
) {
    const root = await realpath(await mkdtemp(join(tmpdir(), 'presenter-packed-unit-')));
    roots.push(root);
    const license =
        'MIT License\nCopyright test fixture. Permission is hereby granted to verify isolated package consumption.\n'.repeat(
            3,
        );
    await writeFile(
        join(root, 'package.json'),
        JSON.stringify({
            devDependencies: { typescript: ts.version, '@types/node': '26.6.6', rxjs: '7.8.2' },
        }),
    );
    await writeFile(join(root, 'LICENSE'), license);
    await mkdir(join(root, 'node_modules/typescript/bin'), { recursive: true });
    await writeFile(join(root, 'node_modules/typescript/bin/tsc'), '');
    await writeFile(
        join(root, 'node_modules/typescript/package.json'),
        JSON.stringify({ name: 'typescript', version: ts.version }),
    );
    const manifests = new Map<string, IPackedPackageManifest>();
    for (const definition of options.packages) {
        manifests.set(definition.name, {
            name: definition.name,
            version: '0.1.0',
            type: 'module',
            license: 'MIT',
            files: ['dist', 'LICENSE'],
            dependencies: Object.fromEntries(
                definition.sdkDependencies.map((name) => [name, '0.1.0']),
            ),
            peerDependencies: definition.externals.includes('rxjs') ? { rxjs: '^7.8.0' } : {},
            exports: {
                '.': { types: './dist/index.d.ts', import: './dist/index.js' },
                './package.json': './package.json',
            },
        });
        await mkdir(join(root, definition.directory), { recursive: true });
        await writeFile(
            join(root, definition.directory, 'package.json'),
            JSON.stringify(manifests.get(definition.name)),
        );
    }
    let consumer = '';
    const calls: {
        command: string;
        args: readonly string[];
        directory: string;
        environment: Readonly<NodeJS.ProcessEnv>;
    }[] = [];
    const command: IPackedCommandRunner = async (executable, args, directory, environment) => {
        calls.push({ command: executable, args, directory, environment });
        if (executable === 'yarn') {
            await writeFile(String(args.at(-1)), 'fixture archive bytes for ' + String(args[1]));
            return '';
        }
        if (executable === 'tar') {
            const name = '@pixel-brewery/' + basename(args[1] ?? '').replace(/\.tgz$/u, '');
            if (args[0] === '-tzf')
                return [
                    'package/package.json',
                    'package/LICENSE',
                    'package/dist/index.js',
                    'package/dist/index.d.ts',
                ].join('\n');
            if (args[2] === 'package/LICENSE') return license;
            return JSON.stringify(manifests.get(name));
        }
        if (executable === 'npm') {
            consumer = directory;
            if (settings.failInstall) throw new Error('Isolated install failed.');
            await mkdir(join(consumer, 'node_modules/@types/node'), { recursive: true });
            await writeFile(join(consumer, 'node_modules/@types/node/index.d.ts'), 'export {};');
            for (const definition of options.packages) {
                const packageRoot = join(consumer, 'node_modules', definition.name);
                if (settings.linkPackage && definition === options.packages[0]) {
                    await mkdir(join(root, 'aliased-package'), { recursive: true });
                    await mkdir(dirname(packageRoot), { recursive: true });
                    await symlink(join(root, 'aliased-package'), packageRoot, 'dir');
                    continue;
                }
                await mkdir(join(packageRoot, 'dist'), { recursive: true });
                await writeFile(
                    join(packageRoot, 'package.json'),
                    JSON.stringify(manifests.get(definition.name)),
                );
                await writeFile(
                    join(packageRoot, 'dist/index.js'),
                    definition.runtime
                        ? 'export const value = 1;'
                        : "throw new Error('Browser adapter was executed.');",
                );
                await writeFile(
                    join(packageRoot, 'dist/index.d.ts'),
                    settings.brokenDeclaration && !definition.runtime
                        ? 'export declare const value: MissingType;'
                        : 'export declare const value: number;',
                );
            }
            return '';
        }
        const actual = [...args];
        if (actual[0] === join(root, 'node_modules/typescript/bin/tsc')) {
            if (actual.includes('--version') && settings.compilerVersion !== undefined)
                return settings.compilerVersion;
            actual[0] = realCompiler;
        }
        return (
            await promisify(execFile)(executable, actual, {
                cwd: directory,
                env: environment,
                encoding: 'utf8',
            })
        ).stdout;
    };
    return { root, calls, command, consumer: (): string => consumer };
}

describe('verifyPackedPackages', () => {
    afterEach(async () => {
        for (const root of roots.splice(0)) await rm(root, { recursive: true, force: true });
    });

    it(
        'uses real isolated TypeScript and Node resolution while keeping adapters type-only',
        { timeout: 30000 },
        async () => {
            // Arrange
            const f = await fixture();
            // Act
            const result = await verifyPackedPackages(f.root, options, f.command);
            // Assert
            expect(result).toEqual({ packages: 2, exports: 4, runtimeImports: 1 });
            const install = f.calls.find((call) => call.command === 'npm')!;
            expect(install.args).toContain('--ignore-scripts');
            expect(install.args).toContain('--no-audit');
            expect(install.environment['NODE_AUTH_TOKEN']).toBeUndefined();
            expect(install.environment['GITHUB_TOKEN']).toBeUndefined();
            expect(install.environment['NODE_OPTIONS']).toBeUndefined();
            expect(f.calls.filter((call) => call.command === 'yarn')).toHaveLength(2);
            expect(f.calls.filter((call) => call.command === process.execPath)).toHaveLength(3);
            await expect(readFile(join(f.consumer(), 'package.json'))).rejects.toMatchObject({
                code: 'ENOENT',
            });
        },
    );

    it(
        'fails the strict consumer type check for an invalid published declaration',
        { timeout: 30000 },
        async () => {
            // Arrange
            const f = await fixture({ brokenDeclaration: true });
            // Act and Assert
            await expect(verifyPackedPackages(f.root, options, f.command)).rejects.toMatchObject({
                stdout: expect.stringContaining('MissingType'),
            });
            expect(f.calls.filter((call) => call.command === process.execPath)).toHaveLength(2);
        },
    );

    it(
        'retains only the verified archives under their registry names for the release',
        { timeout: 30000 },
        async () => {
            // Arrange
            const f = await fixture();
            await mkdir(join(f.root, 'tmp/packages'), { recursive: true });
            await writeFile(join(f.root, 'tmp/packages/stale-0.0.1.tgz'), 'stale archive');
            // Act
            await verifyPackedPackages(
                f.root,
                { ...options, archiveDirectory: 'tmp/packages' },
                f.command,
            );
            // Assert
            expect((await readdir(join(f.root, 'tmp/packages'))).sort()).toEqual([
                'pixel-brewery-presenter-browser-0.1.0.tgz',
                'pixel-brewery-presenter-core-0.1.0.tgz',
            ]);
            expect(
                await readFile(
                    join(f.root, 'tmp/packages/pixel-brewery-presenter-core-0.1.0.tgz'),
                    'utf8',
                ),
            ).toBe('fixture archive bytes for @pixel-brewery/presenter-core');
        },
    );

    it('rejects an archive directory outside the workspace before packing', async () => {
        // Arrange
        const f = await fixture();
        // Act and Assert
        await expect(
            verifyPackedPackages(f.root, { ...options, archiveDirectory: '../outside' }, f.command),
        ).rejects.toThrow('inside the workspace');
        expect(f.calls).toHaveLength(0);
    });

    it('rejects a mismatched compiler before type checking', async () => {
        // Arrange
        const f = await fixture({ compilerVersion: 'Version 0.0.1\n' });
        // Act and Assert
        await expect(verifyPackedPackages(f.root, options, f.command)).rejects.toThrow(
            'must use the pinned TypeScript compiler',
        );
        expect(f.calls.some((call) => call.args.includes('--project'))).toBe(false);
    });

    it('rejects a consumer package aliased back outside the isolated artifact tree', async () => {
        // Arrange
        const f = await fixture({ linkPackage: true });
        // Act and Assert
        await expect(verifyPackedPackages(f.root, options, f.command)).rejects.toThrow(
            'never workspace links',
        );
        expect(f.calls.some((call) => call.command === process.execPath)).toBe(false);
    });

    it('cleans its temporary consumer and never type checks after an install failure', async () => {
        // Arrange
        const f = await fixture({ failInstall: true });
        // Act and Assert
        await expect(verifyPackedPackages(f.root, options, f.command)).rejects.toThrow(
            'Isolated install failed.',
        );
        expect(f.calls.some((call) => call.command === process.execPath)).toBe(false);
        await expect(readFile(join(f.consumer(), 'package.json'))).rejects.toMatchObject({
            code: 'ENOENT',
        });
    });
});
