// #region Imports
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { verifyMosaikMcp } from './verifyMosaikMcp.js';
// #endregion

const server = (tools: readonly string[], rules: string): string => `
import { createInterface } from 'node:readline';
const lines = createInterface({ input: process.stdin });
const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\\n');
lines.on('line', (line) => {
    const message = JSON.parse(line);
    if (message.method === 'initialize') reply(message.id, { protocolVersion: '2024-11-05', capabilities: {} });
    if (message.method === 'tools/list') reply(message.id, { tools: ${JSON.stringify(tools.map((name) => ({ name })))} });
    if (message.method === 'tools/call') reply(message.id, ${rules});
});
`;

describe('verifyMosaikMcp', () => {
    let root: string;

    async function workspace(tools: readonly string[], rules: string, installed = '0.1.213') {
        await writeFile(join(root, 'server.mjs'), server(tools, rules));
        await writeFile(
            join(root, 'package.json'),
            JSON.stringify({ devDependencies: { '@pixel-brewery/mosaik-mcp': '0.1.213' } }),
        );
        await writeFile(
            join(root, 'node_modules/@pixel-brewery/mosaik-mcp/package.json'),
            JSON.stringify({ name: '@pixel-brewery/mosaik-mcp', version: installed }),
        );
        await writeFile(
            join(root, '.vscode/mcp.json'),
            JSON.stringify({
                servers: {
                    mosaik: { type: 'stdio', command: process.execPath, args: ['server.mjs'] },
                },
            }),
        );
    }

    const options = {
        server: 'mosaik',
        packageName: '@pixel-brewery/mosaik-mcp',
        expectedTools: ['get_studio_authoring_rules', 'list_studio_recipes'],
        timeoutMs: 5000,
    };

    beforeEach(async () => {
        root = await mkdtemp(join(tmpdir(), 'presenter-mosaik-mcp-'));
        await mkdir(join(root, 'node_modules/@pixel-brewery/mosaik-mcp'), { recursive: true });
        await mkdir(join(root, '.vscode'));
    });

    afterEach(async () => {
        await rm(root, { recursive: true, force: true });
    });

    it('initializes the registered server, lists its catalog and reads the authoring rules', async () => {
        // Arrange
        await workspace(
            ['get_studio_authoring_rules', 'list_studio_recipes', 'other'],
            "{ content: [{ type: 'text', text: 'rules' }] }",
        );
        // Act and Assert
        await expect(verifyMosaikMcp(root, options)).resolves.toEqual({
            version: '0.1.213',
            tools: 3,
        });
    });

    it('names missing catalog tools', async () => {
        // Arrange
        await workspace(['get_studio_authoring_rules'], "{ content: [{ type: 'text' }] }");
        // Act and Assert
        await expect(verifyMosaikMcp(root, options)).rejects.toThrow(
            'Mosaik MCP is missing tools list_studio_recipes.',
        );
    });

    it('rejects an empty or failed authoring rules result', async () => {
        // Arrange
        await workspace(options.expectedTools, '{ isError: true, content: [] }');
        // Act and Assert
        await expect(verifyMosaikMcp(root, options)).rejects.toThrow(
            'Mosaik authoring rules are unavailable.',
        );
    });

    it('rejects an installed package that differs from the exact root pin before starting it', async () => {
        // Arrange
        await workspace(options.expectedTools, '{ content: [1] }', '0.1.212');
        // Act and Assert
        await expect(verifyMosaikMcp(root, options)).rejects.toThrow(
            'does not match the exact workspace pin',
        );
    });

    it('reports a server that exits before answering', async () => {
        // Arrange
        await workspace(options.expectedTools, '{ content: [1] }');
        await writeFile(join(root, 'server.mjs'), 'process.exit(3);');
        // Act and Assert
        await expect(verifyMosaikMcp(root, options)).rejects.toThrow('Mosaik MCP exited (3).');
    });
});
