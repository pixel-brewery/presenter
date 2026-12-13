// #region Imports
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
// #endregion

/**
 * Reads the published library inventory: every `libs/<slug>` directory with a package manifest.
 *
 * @param root - The workspace root; defaults to the repository that contains this module.
 * @returns The libraries sorted by directory, with their manifest and public entry points.
 * @internal
 */
export function workspacePackages(
    root = fileURLToPath(new URL('../../../../../', import.meta.url)),
) {
    const libraries = join(root, 'libs');
    return readdirSync(libraries, { withFileTypes: true })
        .filter(
            (entry) =>
                entry.isDirectory() && existsSync(join(libraries, entry.name, 'package.json')),
        )
        .map((entry) => entry.name)
        .sort()
        .map((slug) => {
            const directory = join(libraries, slug);
            const manifest = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
            return {
                slug,
                directory,
                name: manifest.name,
                entryPoints: Object.keys(manifest.exports ?? {}).filter(
                    (entry) => entry !== './package.json',
                ),
                manifest,
            };
        });
}
