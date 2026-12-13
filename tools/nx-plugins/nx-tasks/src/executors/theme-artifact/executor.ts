// #region Imports
import { logger, type ExecutorContext } from '@nx/devkit';
import { generateSiteTheme } from './generateSiteTheme.js';
import type { IThemeArtifactOptions } from './interfaces/IThemeArtifactOptions.js';
// #endregion

/**
 * Generates or verifies the project website's Soho theme with the Presenter accent.
 *
 * @param options - Explicit write or check operation, accent and artifact path.
 * @param context - Nx workspace that owns the generated site resource.
 * @returns Success after public runtime generation and artifact verification.
 *
 * @public
 */
export default async function execute(
    options: IThemeArtifactOptions,
    context: ExecutorContext,
): Promise<{ success: boolean }> {
    try {
        await generateSiteTheme(context.root, options);
        logger.info(`Verified ${options.output} from the pinned Mosaik runtime.`);
        return { success: true };
    } catch (error) {
        logger.error(error instanceof Error ? error.message : String(error));
        return { success: false };
    }
}
