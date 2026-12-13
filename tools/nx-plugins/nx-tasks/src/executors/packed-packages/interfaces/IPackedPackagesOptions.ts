// #region Imports
import type { IPackedPackageDefinition } from './IPackedPackageDefinition.js';
// #endregion

/**
 * Configures the packed package family and the isolated consumer's extra type packages.
 *
 * @public
 */
export interface IPackedPackagesOptions {
    /**
     * Every publishable package with its permitted dependency boundary.
     *
     * @public
     */
    readonly packages: readonly IPackedPackageDefinition[];

    /**
     * Additional packages installed in the isolated consumer at their exact root pins,
     * such as `@types/node`. Declared peers are always installed.
     *
     * @public
     */
    readonly consumerPackages: readonly string[];

    /**
     * Workspace-relative directory that receives the verified archives under their
     * registry file names (`<scope>-<name>-<version>.tgz`) for the release workflow.
     * The directory is emptied before packing and filled only after every check passed.
     * Omitted, no archive is retained.
     *
     * @public
     */
    readonly archiveDirectory?: string | undefined;
}
