#!/usr/bin/env node
/**
 * Generates `dist/packages-manifest.json` from the `libs/` package manifests and READMEs.
 *
 * External systems that list the Presenter packages read this manifest instead of a hard-coded
 * array. Every library under `libs/<name>` must ship a `README.md` with a level-one heading and its
 * generated reference under `docs/api/<name>/`; the script fails (exit code 1) when one is missing.
 *
 * Usage:
 *   node tools/nx-plugins/nx-tasks/src/packages/generatePackagesManifest.mjs
 *
 * Environment:
 *   PRESENTER_DOCS_BASE_URL  Base URL of the published package documentation (defaults to the GitHub tree).
 */

// #region Imports
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { workspacePackages } from './workspacePackages.mjs';
// #endregion

const root = fileURLToPath(new URL('../../../../../', import.meta.url));
const outputDirectory = join(root, 'dist');
const outputFile = join(outputDirectory, 'packages-manifest.json');
const docsBaseUrl = (
    process.env.PRESENTER_DOCS_BASE_URL ?? 'https://github.com/pixel-brewery/presenter/tree/main'
).replace(/\/+$/u, '');

const packages = [];
const missing = [];
for (const { slug, directory, manifest } of workspacePackages(root)) {
    const readme = join(directory, 'README.md');
    const title = existsSync(readme)
        ? /^#\s+(.+)$/mu.exec(readFileSync(readme, 'utf8'))?.[1]?.trim()
        : undefined;
    if (!title) missing.push(`libs/${slug}/README.md (level-one heading)`);
    if (!existsSync(join(root, 'docs/api', slug))) missing.push(`docs/api/${slug}/`);
    const metadata =
        manifest.presenter && typeof manifest.presenter === 'object' ? manifest.presenter : {};
    packages.push({
        name: slug,
        title: title ?? slug,
        description: manifest.description ?? '',
        package: manifest.name,
        category: typeof metadata.category === 'string' ? metadata.category : null,
        layer: typeof metadata.layer === 'number' ? metadata.layer : null,
        order: typeof metadata.order === 'number' ? metadata.order : 999,
        tags: Array.isArray(manifest.nx?.tags) ? manifest.nx.tags : [],
        icon: '📦',
        status: 'STABLE',
        docsUrl: `${docsBaseUrl}/libs/${slug}/`,
        apiUrl: `${docsBaseUrl}/docs/api/${slug}/`,
        npmUrl: `https://github.com/orgs/pixel-brewery/packages/npm/package/${manifest.name.split('/')[1]}`,
    });
}

if (missing.length > 0) {
    console.error(
        `Error: every library under libs/ must ship its documentation. Missing:\n${missing.map((path) => `  - ${path}`).join('\n')}`,
    );
    process.exit(1);
}

packages.sort((a, b) => (a.order !== b.order ? a.order - b.order : a.name.localeCompare(b.name)));
const manifest = {
    ...(process.env.PRESENTER_DOCS_BASE_URL
        ? { $schema: `${docsBaseUrl}/schemas/packages-manifest.json` }
        : {}),
    generatedAt: new Date().toISOString(),
    count: packages.length,
    packages,
};
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
    `Generated the packages manifest with ${packages.length} packages: dist/packages-manifest.json`,
);
for (const item of packages) console.log(`  ${item.package} (order: ${item.order})`);
