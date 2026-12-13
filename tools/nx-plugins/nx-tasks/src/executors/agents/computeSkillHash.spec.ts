// #region Imports
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { computeSkillHash } from './computeSkillHash.js';
// #endregion

describe('computeSkillHash', () => {
    it('reproduces the Skills CLI lock hash of the installed upstream skills', async () => {
        // Arrange
        const root = resolve(fileURLToPath(import.meta.url), '../../../../../../..');
        const lock = JSON.parse(await readFile(join(root, 'skills-lock.json'), 'utf8')) as {
            skills: Record<string, { computedHash: string }>;
        };
        // Act and Assert
        for (const name of ['architect', 'designer'])
            expect(await computeSkillHash(join(root, '.agents/skills', name))).toBe(
                lock.skills[name]!.computedHash,
            );
    });

    it('ignores line-ending and metadata differences but detects content changes', async () => {
        // Arrange
        const directory = await mkdtemp(join(tmpdir(), 'presenter-skill-hash-'));
        try {
            await mkdir(join(directory, 'references'));
            await writeFile(join(directory, 'SKILL.md'), '# Skill\nbody\n');
            await writeFile(join(directory, 'references/a.md'), 'a\n');
            const original = await computeSkillHash(directory);
            // Act
            await writeFile(join(directory, 'SKILL.md'), '# Skill\r\nbody\r\n');
            await writeFile(join(directory, 'metadata.json'), '{}');
            const normalized = await computeSkillHash(directory);
            await writeFile(join(directory, 'references/a.md'), 'b\n');
            const changed = await computeSkillHash(directory);
            // Assert
            expect(normalized).toBe(original);
            expect(changed).not.toBe(original);
        } finally {
            await rm(directory, { recursive: true, force: true });
        }
    });
});
