// #region Imports
import { logger, type ExecutorContext } from '@nx/devkit';
import type { IAgentsOptions } from './interfaces/IAgentsOptions.js';
import { syncAgentProjections } from './syncAgentProjections.js';
import { verifyAgentBootstrap } from './verifyAgentBootstrap.js';
// #endregion

/**
 * Synchronizes or checks the agent client projections of the Nx workspace.
 *
 * @param options - Mode, product naming, derived skill prefix and check-mode pins and documents.
 * @param context - The resolved Nx workspace.
 * @returns Success after writing the projections, or after projections, upstream skill pins
 * and bootstrap links all pass in check mode.
 *
 * @public
 */
export default async function execute(
    options: IAgentsOptions,
    context: ExecutorContext,
): Promise<{ success: boolean }> {
    try {
        const count = await syncAgentProjections(
            context.root,
            options.product,
            options.skillPrefix,
            options.mode === 'write',
        );
        if (options.mode === 'write') {
            logger.info(`Agent configuration is synchronized (${count} generated files).`);
            return { success: true };
        }
        if (!options.skillCommit || !options.linkedDocuments)
            throw new Error('Check mode requires skillCommit and linkedDocuments.');
        await verifyAgentBootstrap(
            context.root,
            options.skillCommit,
            options.skillPrefix,
            options.linkedDocuments,
        );
        logger.info(
            `Verified ${count} agent projections, both immutable skill pins and bootstrap documentation links.`,
        );
        return { success: true };
    } catch (error) {
        logger.error(error instanceof Error ? error.message : String(error));
        return { success: false };
    }
}
