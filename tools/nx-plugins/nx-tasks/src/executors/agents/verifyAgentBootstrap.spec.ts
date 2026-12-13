// #region Imports
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { computeSkillHash } from './computeSkillHash.js';
import { verifyAgentBootstrap } from './verifyAgentBootstrap.js';
// #endregion

const commit = 'dce2121d444cd22b0a31f001ecb083518c4a0b60';

describe('verifyAgentBootstrap', () => {
    let root: string;

    async function write(name: string, content: string): Promise<void> {
        await mkdir(dirname(join(root, name)), { recursive: true });
        await writeFile(join(root, name), content);
    }

    async function writeLock(overrides: Record<string, unknown> = {}): Promise<void> {
        const skills: Record<string, unknown> = {};
        for (const name of ['architect', 'designer'])
            skills[name] = {
                commit,
                computedHash: await computeSkillHash(join(root, '.agents/skills', name)),
                installMode: 'copy',
                ref: commit,
                skillPath: `skills/${name}/SKILL.md`,
                source: 'pixel-brewery/skills',
                sourceType: 'github',
                ...overrides,
            };
        await write('skills-lock.json', JSON.stringify({ skills, version: 2 }));
    }

    beforeEach(async () => {
        root = await mkdtemp(join(tmpdir(), 'presenter-bootstrap-'));
        for (const name of ['architect', 'designer']) {
            await write(`.agents/skills/${name}/SKILL.md`, `# ${name}\n`);
            await write(
                `.agents/skills/presenter-${name}/SKILL.md`,
                `---\nmetadata:\n  inherits: ${name}\n---\n\nRead [base](../${name}/SKILL.md).\n`,
            );
        }
        await write('docs/plans/presenter.md', '# Plan\n');
        await write(
            'README.md',
            '[Plan](docs/plans/presenter.md) · [Site](https://example.com) · [Top](#top)\n\n```md\n[Ignored](missing.md)\n```\n',
        );
        await writeLock();
    });

    afterEach(async () => {
        await rm(root, { recursive: true, force: true });
    });

    it('accepts reviewed pins, matching content and resolvable bootstrap links', async () => {
        await expect(
            verifyAgentBootstrap(root, commit, 'presenter', [
                'README.md',
                'docs/plans/presenter.md',
            ]),
        ).resolves.toBe(4);
    });

    it('rejects a pin that differs from the reviewed commit', async () => {
        // Arrange
        await writeLock({ ref: 'a'.repeat(40) });
        // Act and Assert
        await expect(verifyAgentBootstrap(root, commit, 'presenter', [])).rejects.toThrow(
            'Invalid upstream pin for architect',
        );
    });

    it('rejects installed upstream content that was edited in place', async () => {
        // Arrange
        await write('.agents/skills/designer/SKILL.md', '# designer edited\n');
        // Act and Assert
        await expect(verifyAgentBootstrap(root, commit, 'presenter', [])).rejects.toThrow(
            'Installed designer content differs from its lock',
        );
    });

    it('rejects a derived skill that does not load its base', async () => {
        // Arrange
        await write('.agents/skills/presenter-architect/SKILL.md', '# Standalone\n');
        // Act and Assert
        await expect(verifyAgentBootstrap(root, commit, 'presenter', [])).rejects.toThrow(
            'presenter-architect must inherit and load its pinned base',
        );
    });

    it('rejects a bootstrap document with a broken relative link', async () => {
        // Arrange
        await write('README.md', '[Guide](docs/guides/missing.md)\n');
        // Act and Assert
        await expect(
            verifyAgentBootstrap(root, commit, 'presenter', ['README.md']),
        ).rejects.toThrow('README.md links to missing path docs/guides/missing.md');
    });
});
