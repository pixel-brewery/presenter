// #region Imports
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { syncAgentProjections } from './syncAgentProjections.js';
// #endregion

const registry = {
    servers: {
        mosaik: { type: 'stdio', command: 'yarn', args: ['exec', 'mosaik-mcp'] },
        'nx-mcp': { type: 'stdio', command: 'yarn', args: ['nx', 'mcp'] },
    },
};

describe('syncAgentProjections', () => {
    let root: string;

    async function write(name: string, content: string): Promise<void> {
        await mkdir(dirname(join(root, name)), { recursive: true });
        await writeFile(join(root, name), content);
    }

    beforeEach(async () => {
        root = await mkdtemp(join(tmpdir(), 'presenter-agents-'));
        await write('AGENTS.md', '# Agents\n');
        await write(
            '.agents/config.json',
            JSON.stringify({
                codexSubagents: { 'ci-monitor-subagent': 'CI helper.' },
                roles: {
                    architect: { skill: 'presenter-architect', description: 'Design contracts.' },
                    designer: { skill: 'presenter-designer', description: 'Review interactions.' },
                },
            }),
        );
        await write('.vscode/mcp.json', JSON.stringify(registry));
        await write('.codex/agents/ci-monitor-subagent.toml', 'name = "ci"\n');
        for (const skill of ['architect', 'designer', 'presenter-architect', 'presenter-designer'])
            await write(`.agents/skills/${skill}/SKILL.md`, `# ${skill}\n`);
    });

    afterEach(async () => {
        await rm(root, { recursive: true, force: true });
    });

    it('writes every client projection from the canonical sources and then checks clean', async () => {
        // Act
        const count = await syncAgentProjections(root, 'Presenter', 'presenter', true);
        // Assert
        expect(count).toBe(21);
        expect(await readFile(join(root, 'CLAUDE.md'), 'utf8')).toContain(
            '@AGENTS.md\n\nRead and apply [AGENTS.md](AGENTS.md) for every task.\nFollow [Presenter Architect](.agents/skills/presenter-architect/SKILL.md)',
        );
        expect(await readFile(join(root, '.github/copilot-instructions.md'), 'utf8')).toContain(
            '[AGENTS.md](../AGENTS.md)',
        );
        expect(JSON.parse(await readFile(join(root, '.mcp.json'), 'utf8'))).toEqual({
            mcpServers: { mosaik: registry.servers.mosaik },
        });
        expect(await readFile(join(root, '.codex/config.toml'), 'utf8')).toContain(
            '[agents.ci-monitor-subagent]\ndescription = "CI helper."',
        );
        expect(await readFile(join(root, '.codex/agents/ci-monitor-subagent.toml'), 'utf8')).toBe(
            'name = "ci"\n',
        );
        await expect(syncAgentProjections(root, 'Presenter', 'presenter', false)).resolves.toBe(21);
    });

    it('reports drift in check mode without repairing it', async () => {
        // Arrange
        await syncAgentProjections(root, 'Presenter', 'presenter', true);
        await writeFile(join(root, 'GEMINI.md'), 'edited\n');
        // Act and Assert
        await expect(syncAgentProjections(root, 'Presenter', 'presenter', false)).rejects.toThrow(
            'out of sync. Run yarn agents:sync.\n- GEMINI.md',
        );
        expect(await readFile(join(root, 'GEMINI.md'), 'utf8')).toBe('edited\n');
    });

    it('rejects roles whose skills do not carry the product prefix', async () => {
        // Act and Assert
        await expect(syncAgentProjections(root, 'Remote', 'remote', true)).rejects.toThrow(
            'Invalid architect definition',
        );
        await expect(readFile(join(root, 'CLAUDE.md'), 'utf8')).rejects.toMatchObject({
            code: 'ENOENT',
        });
    });

    it('rejects an MCP registry that deviates from the workspace servers', async () => {
        // Arrange
        await write(
            '.vscode/mcp.json',
            JSON.stringify({
                servers: {
                    ...registry.servers,
                    mosaik: { type: 'http', command: 'yarn', args: ['exec', 'mosaik-mcp'] },
                },
            }),
        );
        // Act and Assert
        await expect(syncAgentProjections(root, 'Presenter', 'presenter', true)).rejects.toThrow(
            'must define the workspace Mosaik and Nx stdio servers',
        );
    });

    it('requires installed configuration for every declared Codex subagent', async () => {
        // Arrange
        await rm(join(root, '.codex/agents/ci-monitor-subagent.toml'));
        // Act and Assert
        await expect(syncAgentProjections(root, 'Presenter', 'presenter', true)).rejects.toThrow(
            'ENOENT',
        );
    });
});
