/**
 * Defines one publishable package and its permitted dependency boundary.
 *
 * @public
 */
export interface IPackedPackageDefinition {
    /**
     * Full public npm package name.
     *
     * @public
     */
    readonly name: string;

    /**
     * Owning library directory relative to the workspace root.
     *
     * @public
     */
    readonly directory: string;

    /**
     * Complete allowed set of direct workspace package dependencies.
     *
     * @public
     */
    readonly sdkDependencies: readonly string[];

    /**
     * Complete allowed set of external dependencies and peers. Shipped code may import
     * only these packages, its workspace dependencies and relative owners.
     *
     * @public
     */
    readonly externals: readonly string[];

    /**
     * Allows an ordinary Node process to import this artifact's public entries. Browser
     * and framework adapters are type checked only.
     *
     * @public
     */
    readonly runtime: boolean;
}
