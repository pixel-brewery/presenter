// #region Imports
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { generateSiteTheme } from './generateSiteTheme.js';
// #endregion

const workspace = resolve(fileURLToPath(new URL('.', import.meta.url)), '../../../../../..');

describe('generateSiteTheme', () => {
    const directories: string[] = [];

    afterEach(async () => {
        await Promise.all(
            directories
                .splice(0)
                .map((directory) => rm(directory, { recursive: true, force: true })),
        );
    });

    async function output(): Promise<string> {
        const directory = await mkdtemp(join(tmpdir(), 'presenter-theme-'));
        directories.push(directory);
        return relative(workspace, join(directory, 'theme.json'));
    }

    it('writes the Soho theme with the accent palette and the warm portfolio scheme', async () => {
        // Arrange
        const path = await output();

        // Act
        await generateSiteTheme(workspace, { mode: 'write', accent: '#D9482B', output: path });

        // Assert
        const theme = JSON.parse(await readFile(resolve(workspace, path), 'utf8')) as {
            name: string;
            scheme: { light: { background: string; surface: string } };
            palette: { light: { primary: Record<string, string> } };
        };
        expect(theme.name).toBe('soho');
        expect(theme.scheme.light.background).toBe('#fbf9f6');
        expect(theme.scheme.light.surface).toBe('#f3ede7');
        expect(Object.keys(theme.palette.light.primary).length).toBeGreaterThan(5);
    }, 60_000);

    it('accepts an unchanged artifact and rejects a stale one in check mode', async () => {
        // Arrange
        const path = await output();
        await generateSiteTheme(workspace, { mode: 'write', accent: '#D9482B', output: path });

        // Act
        const unchanged = generateSiteTheme(workspace, {
            mode: 'check',
            accent: '#D9482B',
            output: path,
        });
        await unchanged;
        await writeFile(resolve(workspace, path), '{}\n');
        const stale = generateSiteTheme(workspace, {
            mode: 'check',
            accent: '#D9482B',
            output: path,
        });

        // Assert
        await expect(unchanged).resolves.toBeUndefined();
        await expect(stale).rejects.toThrow(/is stale/);
    }, 60_000);

    it('rejects an accent that is not a hexadecimal color', async () => {
        // Arrange
        const path = await output();

        // Act
        const result = generateSiteTheme(workspace, {
            mode: 'write',
            accent: 'vermilion',
            output: path,
        });

        // Assert
        await expect(result).rejects.toThrow(/#rrggbb/);
    });
});
