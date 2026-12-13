/**
 * Selects the authored source trees checked against the repository conventions.
 *
 * @public
 */
export interface ISourceConventionsOptions {
    /**
     * Workspace-relative top-level directories whose TypeScript sources are checked.
     * Specs, declaration files and build or dependency directories are always skipped.
     *
     * @public
     */
    readonly scopes: readonly string[];
}
