/**
 * Selects the documented packages and whether their reference is regenerated or checked.
 *
 * @public
 */
export interface IApiDocsOptions {
    /**
     * Writes the owned API directory or fails when its committed contents drift.
     *
     * @public
     */
    readonly mode: 'write' | 'check';

    /**
     * Library directory names under `libs/` whose public exports are documented.
     * Every listed package must exist and declare a root export.
     *
     * @public
     */
    readonly packages: readonly string[];
}
