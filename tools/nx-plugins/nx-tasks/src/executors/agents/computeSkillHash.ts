// #region Imports
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
// #endregion

/**
 * Computes the Skills CLI version-2 content hash of an installed skill directory.
 *
 * @remarks The hash covers sorted UTF-8 relative paths and length-prefixed file contents.
 * Text content is normalized to LF line endings; binary content is hashed unchanged.
 * `metadata.json` and `.git`, `__pycache__` and `__pypackages__` directories are excluded.
 *
 * @param directory - Absolute path of the installed skill directory.
 * @returns The lowercase hexadecimal SHA-256 digest recorded by the Skills CLI lock.
 * @throws When the directory contains a symbolic link or cannot be read.
 *
 * @public
 */
export async function computeSkillHash(directory: string): Promise<string> {
    const files = await collectSkillFiles(directory, '');
    files.sort((left, right) => Buffer.compare(left.path, right.path));
    const hash = createHash('sha256');
    for (const file of files) {
        hash.update(file.path)
            .update('\0')
            .update(String(file.content.length))
            .update('\0')
            .update(file.content);
    }
    return hash.digest('hex');
}

async function collectSkillFiles(
    root: string,
    prefix: string,
): Promise<{ path: Buffer; content: Buffer }[]> {
    const excluded = new Set(['.git', '__pycache__', '__pypackages__']);
    const directory = resolve(root, prefix);
    const files: { path: Buffer; content: Buffer }[] = [];

    for (const entry of await readdir(directory, { withFileTypes: true })) {
        if (entry.name === 'metadata.json') continue;
        if (entry.isSymbolicLink())
            throw new Error(`Unexpected skill symlink ${resolve(directory, entry.name)}`);
        const relativePath = prefix + entry.name;

        if (entry.isDirectory() && !excluded.has(entry.name)) {
            files.push(...(await collectSkillFiles(root, relativePath + '/')));
        } else if (entry.isFile()) {
            const content = await readFile(resolve(root, relativePath));
            files.push({
                path: Buffer.from(relativePath),
                content: content.includes(0)
                    ? content
                    : Buffer.from(content.toString('latin1').replaceAll('\r\n', '\n'), 'latin1'),
            });
        }
    }

    return files;
}
