// #region Imports
import { logger, type ExecutorContext } from '@nx/devkit';
import type { ISourceConventionsOptions } from './interfaces/ISourceConventionsOptions.js';
import { verifySourceConventions } from './verifySourceConventions.js';
// #endregion

/**
 * Checks authored sources and the Git index against repository conventions.
 *
 * @param options - Top-level source trees to check; no rule can be waived through options.
 * @param context - Nx workspace containing the production and tooling source owners.
 * @returns Success when all checked files satisfy the source conventions. Each violation is
 * logged as `path:line: message`.
 *
 * @public
 */
export default async function execute(
    options: ISourceConventionsOptions,
    context: ExecutorContext,
): Promise<{ success: boolean }> {
    try {
        const count = await verifySourceConventions(context.root, options.scopes);
        logger.info(`Verified source conventions for ${count} source files.`);
        return { success: true };
    } catch (error) {
        logger.error(error instanceof Error ? error.message : String(error));
        return { success: false };
    }
}
