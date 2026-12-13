// #region Imports
import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { computeSkillHash } from './computeSkillHash.js';
// #endregion

/**
 * Verifies the immutable upstream skill pins and the links of the bootstrap documents.
 *
 * @remarks Both upstream skills, `architect` and `designer`, must be pinned in the Skills
 * CLI version-2 lock to the reviewed commit, installed as copies whose content matches the
 * recorded hash, and loaded by their derived `<prefix>-<role>` skill. Every relative link
 * and `src` attribute outside fenced code blocks in the listed documents must resolve.
 *
 * @param root - Workspace root.
 * @param skillCommit - Reviewed full Git commit both upstream pins must reference.
 * @param skillPrefix - Prefix of the derived role skills.
 * @param documents - Workspace-relative Markdown documents whose links are checked.
 * @returns The number of verified skills and documents.
 * @throws When a pin, installed content, derivation or link is invalid.
 *
 * @public
 */
export async function verifyAgentBootstrap(
    root: string,
    skillCommit: string,
    skillPrefix: string,
    documents: readonly string[],
): Promise<number> {
    root = resolve(root);
    if (!/^[0-9a-f]{40}$/.test(skillCommit))
        throw new Error('Pin the upstream skills to a full Git commit.');
    const lock = JSON.parse(await readFile(resolve(root, 'skills-lock.json'), 'utf8')) as {
        readonly version?: number;
        readonly skills?: Record<string, Record<string, unknown> | undefined>;
    };
    if (lock.version !== 2) throw new Error('Expected the Skills CLI v2 lock format.');

    const roles = ['architect', 'designer'];
    for (const name of roles) {
        const entry = lock.skills?.[name];
        if (
            entry?.['source'] !== 'pixel-brewery/skills' ||
            entry['ref'] !== skillCommit ||
            (entry['commit'] !== undefined && entry['commit'] !== skillCommit) ||
            entry['sourceType'] !== 'github' ||
            entry['skillPath'] !== `skills/${name}/SKILL.md` ||
            entry['installMode'] !== 'copy'
        )
            throw new Error(`Invalid upstream pin for ${name}.`);
        const hash = await computeSkillHash(resolve(root, '.agents/skills', name));
        if (hash !== entry['computedHash'])
            throw new Error(`Installed ${name} content differs from its lock.`);
        const derived = await readFile(
            resolve(root, '.agents/skills', `${skillPrefix}-${name}`, 'SKILL.md'),
            'utf8',
        );
        if (!derived.includes(`inherits: ${name}`) || !derived.includes(`../${name}/SKILL.md`))
            throw new Error(`${skillPrefix}-${name} must inherit and load its pinned base.`);
    }

    for (const document of documents) {
        const file = resolve(root, document);
        const source = await readFile(file, 'utf8');
        const prose = source.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '');
        const targets = [
            ...Array.from(prose.matchAll(/\]\(([^)\s]+)\)/g), (match) => match[1]!),
            ...Array.from(prose.matchAll(/\bsrc="([^"]+)"/g), (match) => match[1]!),
        ];
        for (const target of targets) {
            if (target.startsWith('#') || /^[a-z][a-z\d+.-]*:/i.test(target)) continue;
            const relativePath = decodeURIComponent(target.split('#')[0]!);
            try {
                await access(resolve(dirname(file), relativePath));
            } catch {
                throw new Error(`${document} links to missing path ${target}.`);
            }
        }
    }

    return roles.length + documents.length;
}
