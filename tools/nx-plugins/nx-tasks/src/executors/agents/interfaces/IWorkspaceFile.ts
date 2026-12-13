/**
 * Locates a validated workspace file that may not exist yet.
 *
 * @public
 */
export interface IWorkspaceFile {
    /**
     * Absolute path inside the workspace.
     *
     * @public
     */
    readonly path: string;

    /**
     * Whether a regular file currently exists at the path.
     *
     * @public
     */
    readonly exists: boolean;
}
