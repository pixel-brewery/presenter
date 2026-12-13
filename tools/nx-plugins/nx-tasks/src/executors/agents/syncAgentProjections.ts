// #region Imports
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { readAgentSources } from './readAgentSources.js';
import { renderAgentProjections } from './renderAgentProjections.js';
import { resolveWorkspaceFile } from './resolveWorkspaceFile.js';
// #endregion

/**
 * Synchronizes the explicitly owned agent projections or reports their drift.
 *
 * @remarks Only files whose rendered content differs are written. Check mode never writes.
 * Files outside the rendered set, such as tool-installed Codex subagents, are left intact.
 *
 * @param root - Workspace root.
 * @param product - Product name used in generated instructions.
 * @param skillPrefix - Prefix of the derived role skills.
 * @param write - Whether to write drifted projections instead of failing.
 * @returns The number of generated projections.
 * @throws When the sources are invalid, or in check mode when any projection drifted.
 *
 * @public
 */
export async function syncAgentProjections(
    root: string,
    product: string,
    skillPrefix: string,
    write: boolean,
): Promise<number> {
    root = resolve(root);
    const output = renderAgentProjections(await readAgentSources(root, skillPrefix), product);
    const differences: { name: string; path: string; content: string }[] = [];

    for (const [name, content] of output) {
        const { path, exists } = await resolveWorkspaceFile(root, name);
        if (!exists || (await readFile(path, 'utf8')) !== content) {
            differences.push({ name, path, content });
        }
    }

    if (differences.length && !write) {
        throw new Error(
            `Generated agent configuration is out of sync. Run yarn agents:sync.\n${differences.map(({ name }) => `- ${name}`).join('\n')}`,
        );
    }

    for (const { path, content } of differences) {
        await mkdir(dirname(path), { recursive: true });
        await writeFile(path, content);
    }

    return output.size;
}
