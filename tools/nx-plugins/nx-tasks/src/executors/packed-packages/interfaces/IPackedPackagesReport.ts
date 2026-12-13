/**
 * Reports completed checks against real packed artifacts and their isolated consumer.
 *
 * @public
 */
export interface IPackedPackagesReport {
    /**
     * Number of package tarballs packed and installed in the consumer.
     *
     * @public
     */
    readonly packages: number;

    /**
     * Number of public entries resolved and type checked.
     *
     * @public
     */
    readonly exports: number;

    /**
     * Number of public entries imported in an ordinary Node process.
     *
     * @public
     */
    readonly runtimeImports: number;
}
