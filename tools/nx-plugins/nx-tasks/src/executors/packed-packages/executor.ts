// #region Imports
import { logger, type ExecutorContext } from '@nx/devkit';
import type { IPackedPackagesOptions } from './interfaces/IPackedPackagesOptions.js';
import { verifyPackedPackages } from './verifyPackedPackages.js';
// #endregion

/**
 * Verifies actual publication artifacts through a credential-free isolated consumer.
 *
 * @param options - Package family, dependency boundaries and consumer type packages.
 * @param context - Nx workspace owning the packages and their prerequisite builds.
 * @returns Success only after metadata, graph, strict types and runtime imports pass.
 *
 * @public
 */
export default async function execute(
    options: IPackedPackagesOptions,
    context: ExecutorContext,
): Promise<{ success: boolean }> {
    try {
        const report = await verifyPackedPackages(context.root, options);
        logger.info(
            `Verified ${report.packages} packed packages, ${report.exports} public exports and ${report.runtimeImports} Node imports.`,
        );
        return { success: true };
    } catch (error) {
        logger.error(error instanceof Error ? error.message : String(error));
        // Failed external tools carry their diagnostics on the error, not in its message.
        for (const stream of ['stdout', 'stderr'] as const) {
            const output = (error as Partial<Record<typeof stream, unknown>> | null)?.[stream];
            if (typeof output === 'string' && output.trim())
                logger.error(output.trim().slice(0, 64 * 1024));
        }
        return { success: false };
    }
}
