// #region Imports
import { lstat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import type { IWorkspaceFile } from './interfaces/IWorkspaceFile.js';
// #endregion

/**
 * Resolves a workspace-relative file without following unexpected file types.
 *
 * @param root - Absolute workspace root.
 * @param name - Forward-slash path relative to the root, without `.` or `..` segments.
 * @returns The absolute path and whether a regular file exists there.
 * @throws When the name is not a plain relative path, an ancestor is not a directory or
 * the target exists but is not a regular file.
 *
 * @public
 */
export async function resolveWorkspaceFile(root: string, name: string): Promise<IWorkspaceFile> {
    const parts = name.split('/');
    if (parts.some((part) => !part || part === '.' || part === '..' || part.includes('\\'))) {
        throw new Error(`Invalid workspace file: ${name}`);
    }

    let path = root;
    for (const part of parts.slice(0, -1)) {
        path = join(path, part);
        const metadata = await statIfPresent(path);
        if (metadata && !metadata.isDirectory()) {
            throw new Error(`Expected a directory at ${relative(root, path)}`);
        }
    }

    path = join(path, parts.at(-1)!);
    const metadata = await statIfPresent(path);
    if (metadata && !metadata.isFile()) {
        throw new Error(`Expected a regular file at ${name}`);
    }

    return { path, exists: Boolean(metadata) };
}

async function statIfPresent(path: string): Promise<Awaited<ReturnType<typeof lstat>> | undefined> {
    try {
        return await lstat(path);
    } catch (error) {
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return undefined;
        throw error;
    }
}
