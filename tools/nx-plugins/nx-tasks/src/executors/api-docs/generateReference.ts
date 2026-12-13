// #region Imports
import {
    cp,
    lstat,
    mkdir,
    mkdtemp,
    readFile,
    readdir,
    realpath,
    rm,
    writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, posix } from 'node:path';
import { convertEntry } from './convertEntry.js';
import type { IPackageManifest } from './interfaces/IPackageManifest.js';
// #endregion

/**
 * Generates a portable package reference or compares it to the committed files.
 *
 * @remarks The generator owns `docs/api` completely. Authored documentation elsewhere in
 * `docs/` is never read or modified. Writes happen only after every listed entry point has
 * converted and validated in a temporary staging directory, which is always removed.
 *
 * @param root - Nx workspace root.
 * @param mode - Whether to replace the owned API directory or verify it without writing.
 * @param packages - Library directory names under `libs/` to document, in any order.
 * @returns Number of documented package entry points.
 * @throws When a listed package is missing, a manifest export, TypeDoc result or
 * generated file is invalid, or checked output differs from the checkout.
 *
 * @public
 */
export async function generateReference(
    root: string,
    mode: 'write' | 'check',
    packages: readonly string[],
): Promise<number> {
    const repository = await realpath(root);
    const docs = join(repository, 'docs');
    const staging = await realpath(await mkdtemp(join(tmpdir(), 'presenter-api-')));
    const libraries = join(repository, 'libs');
    const documented = [];
    const failures: string[] = [];

    try {
        if (!packages.length) throw new Error('List at least one package to document.');
        for (const name of [...new Set(packages)].sort((a, b) => a.localeCompare(b))) {
            if (!/^[a-z][a-z0-9-]*$/.test(name))
                throw new Error(`Expected a library directory name: ${name}.`);
            const library = join(libraries, name);
            let manifest: IPackageManifest;
            try {
                manifest = JSON.parse(await readFile(join(library, 'package.json'), 'utf8'));
            } catch (error) {
                throw new Error(
                    `libs/${name}/package.json could not be read: ${error instanceof Error ? error.message : String(error)}`,
                );
            }
            if (!manifest.exports?.['.'])
                throw new Error(`${manifest.name} must declare a root export.`);

            const entryPoints = [];
            for (const [subpath, targets] of Object.entries(manifest.exports).sort(([a], [b]) =>
                a.localeCompare(b),
            )) {
                if (subpath === './package.json') continue;
                if (typeof targets === 'string')
                    throw new Error(
                        `Expected conditional package exports in ${manifest.name}: ${subpath}.`,
                    );
                if (subpath !== '.' && !/^\.\/[\w-]+(?:\/[\w-]+)*$/.test(subpath)) {
                    throw new Error(
                        `Expected a literal package subpath in ${manifest.name}: ${subpath}`,
                    );
                }
                const sourcePath = targets.types?.match(/^\.\/dist\/([\w/-]+)\.d\.ts$/)?.[1];
                if (
                    !sourcePath ||
                    (targets.import ?? targets.default) !== `./dist/${sourcePath}.js`
                ) {
                    throw new Error(
                        `Expected matching ESM and declaration exports in ${manifest.name}: ${subpath}`,
                    );
                }

                const suffix = subpath === '.' ? '' : `subpaths/${subpath.slice(2)}`;
                const importPath = manifest.name + (subpath === '.' ? '' : subpath.slice(1));
                const markdown = posix.join('api', name, suffix);
                const reflection = posix.join('api', name, suffix, 'reflection.json');
                let exports: Awaited<ReturnType<typeof convertEntry>>;
                try {
                    exports = await convertEntry({
                        root: repository,
                        staging,
                        importPath,
                        source: join(library, 'src', `${sourcePath}.ts`),
                        config: join(library, 'tsconfig.lib.json'),
                        markdown,
                        reflection,
                    });
                } catch (error) {
                    failures.push(
                        `${importPath}: ${error instanceof Error ? error.message : String(error)}`,
                    );
                    continue;
                }
                entryPoints.push({
                    importPath,
                    markdown: `${markdown}/index.md`,
                    reflection,
                    exports,
                });
            }
            documented.push({ name: manifest.name, version: manifest.version, entryPoints });
        }

        if (failures.length)
            throw new Error(`API reference validation failed:\n${failures.join('\n')}`);
        const index = { schemaVersion: 1, linkBase: 'docs/', packages: documented };
        await mkdir(join(staging, 'api'), { recursive: true });
        await writeFile(
            join(staging, 'api', 'api-index.json'),
            `${JSON.stringify(index, null, 2)}\n`,
        );
        const expected = await readGeneratedFiles(staging);
        for (const pkg of documented) {
            for (const entry of pkg.entryPoints) {
                for (const link of [
                    entry.markdown,
                    entry.reflection,
                    ...entry.exports.map((symbol) => symbol.link),
                ]) {
                    if (!expected.has(link.split('#')[0]!))
                        throw new Error(`Generated API reference is missing ${link}.`);
                }
            }
        }
        for (const [file, contents] of expected) {
            if (contents.includes(repository) || contents.includes(staging)) {
                throw new Error(
                    `Generated API reference contains a machine-specific path: ${file}`,
                );
            }
        }
        const actual = await readGeneratedFiles(docs);
        if (mode === 'check') {
            const paths = new Set([...expected.keys(), ...actual.keys()]);
            const differences = [...paths]
                .filter((file) => expected.get(file) !== actual.get(file))
                .sort();
            if (differences.length)
                throw new Error(`Run yarn docs to update:\n${differences.join('\n')}`);
        } else {
            for (const directory of await generatedDirectories(docs)) {
                await rm(join(docs, directory), { recursive: true });
            }
            for (const directory of await generatedDirectories(staging)) {
                const destination = join(docs, directory);
                await mkdir(dirname(destination), { recursive: true });
                await cp(join(staging, directory), destination, { recursive: true });
            }
        }

        return documented.reduce((count, pkg) => count + pkg.entryPoints.length, 0);
    } finally {
        await rm(staging, { recursive: true, force: true });
    }
}

async function generatedDirectories(docs: string): Promise<string[]> {
    if (!(await directoryExists(docs))) return [];
    return (await directoryExists(join(docs, 'api'))) ? ['api'] : [];
}

async function directoryExists(path: string): Promise<boolean> {
    try {
        const stat = await lstat(path);
        if (!stat.isDirectory())
            throw new Error(`Expected an owned documentation directory at ${path}.`);
        return true;
    } catch (error) {
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false;
        throw error;
    }
}

async function readGeneratedFiles(root: string): Promise<Map<string, string>> {
    const files = new Map<string, string>();
    async function visit(directory: string): Promise<void> {
        for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
            const relative = posix.join(directory, entry.name);
            if (entry.isDirectory()) await visit(relative);
            else if (entry.isFile())
                files.set(relative, await readFile(join(root, relative), 'utf8'));
            else throw new Error(`Unexpected file type in generated documentation: ${relative}.`);
        }
    }
    for (const directory of await generatedDirectories(root)) await visit(directory);
    return files;
}
