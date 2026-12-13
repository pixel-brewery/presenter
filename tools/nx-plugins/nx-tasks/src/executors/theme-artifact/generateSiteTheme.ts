// #region Imports
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { build } from 'vite';
import type { IThemeArtifactOptions } from './interfaces/IThemeArtifactOptions.js';
// #endregion

/**
 * Generates or verifies the project website theme through the public Mosaik runtime.
 *
 * @remarks Bundles the pinned `@pixel-brewery/mosaik-themes` runtime at this development
 * boundary, exactly as Remote does, so the Soho data and palette generator are preserved
 * without importing their declarations into the strict compilation. The light scheme uses
 * the warm portfolio background shared by the Pixel Brewery project sites.
 *
 * @param workspace - Nx workspace containing the pinned theme dependency.
 * @param options - Mode, accent and artifact location.
 * @returns Completion after the JSON artifact is written or verified.
 * @throws A dependency, theme generation or stale-artifact failure.
 *
 * @public
 */
export async function generateSiteTheme(
    workspace: string,
    options: IThemeArtifactOptions,
): Promise<void> {
    if (!/^#[0-9a-f]{6}$/i.test(options.accent))
        throw new Error(`The theme accent must be a #rrggbb color: ${options.accent}`);
    const entry = 'virtual:presenter-site-theme';
    const result = await build({
        root: workspace,
        configFile: false,
        logLevel: 'error',
        plugins: [
            {
                name: 'presenter-site-theme',
                resolveId(id) {
                    return id === entry || id === resolve(workspace, entry) ? '\0' + entry : null;
                },
                load(id) {
                    if (id !== '\0' + entry) return null;
                    const accent = JSON.stringify(options.accent);
                    return `import { SohoTheme, ThemeGenerator } from '@pixel-brewery/mosaik-themes';
const base = SohoTheme.SOHO_THEME;
const generator = new ThemeGenerator();
export default { ...base, palette: {
light: { ...base.palette.light, primary: generator.generatePalette('soho', ${accent}, 'light') },
dark: { ...base.palette.dark, primary: generator.generatePalette('soho', ${accent}, 'dark') }
} };`;
                },
            },
        ],
        build: { write: false, minify: false, lib: { entry, formats: ['es'] } },
    });
    const outputs = (Array.isArray(result) ? result : [result]).flatMap((value) =>
        'output' in value ? value.output : [],
    );
    const chunks = outputs.filter((value) => value.type === 'chunk');
    if (chunks.length !== 1 || chunks[0]!.imports.length || chunks[0]!.dynamicImports.length)
        throw new Error('The site theme must be a single self-contained runtime artifact.');
    const module = (await import(
        'data:text/javascript;base64,' + Buffer.from(chunks[0]!.code).toString('base64')
    )) as { default: unknown };
    const theme = module.default;
    if (!isRecord(theme) || !isRecord(theme.scheme) || !isRecord(theme.scheme.light))
        throw new Error('The public Mosaik theme did not produce the required scheme object.');
    const value = {
        ...theme,
        scheme: {
            ...theme.scheme,
            light: { ...theme.scheme.light, background: '#fbf9f6', surface: '#f3ede7' },
        },
    };
    const content = JSON.stringify(value, null, 4) + '\n';
    if (content.length > 1024 * 1024)
        throw new Error('The public Mosaik theme exceeds its JSON artifact budget.');
    const file = resolve(workspace, options.output);
    if (options.mode === 'check') {
        const current = await readFile(file, 'utf8').catch(() => undefined);
        if (current !== content)
            throw new Error(
                `The generated theme ${options.output} is stale. Run yarn nx run nx-tasks:theme:generate.`,
            );
        return;
    }
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, content);
}

/**
 * Narrows an unknown value to a plain object record.
 *
 * @param value - The value to test.
 * @returns Whether the value is a non-array object.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
