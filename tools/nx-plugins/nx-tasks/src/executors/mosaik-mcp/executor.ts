// #region Imports
import { logger, type ExecutorContext } from '@nx/devkit';
import type { IMosaikMcpOptions } from './interfaces/IMosaikMcpOptions.js';
import { verifyMosaikMcp } from './verifyMosaikMcp.js';
// #endregion

/**
 * Verifies the pinned local Mosaik MCP server of the Nx workspace.
 *
 * @param options - Registry server, pinned package, expected tools and request timeout.
 * @param context - The resolved Nx workspace whose root starts the server.
 * @returns Success after the server listed the expected tools and returned its rules.
 *
 * @public
 */
export default async function execute(
    options: IMosaikMcpOptions,
    context: ExecutorContext,
): Promise<{ success: boolean }> {
    try {
        const report = await verifyMosaikMcp(context.root, options);
        logger.info(
            `Mosaik MCP ${report.version} listed ${report.tools} tools and returned the authoring rules.`,
        );
        return { success: true };
    } catch (error) {
        logger.error(error instanceof Error ? error.message : String(error));
        return { success: false };
    }
}
