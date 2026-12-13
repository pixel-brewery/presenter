/**
 * Configures agent projection synchronization and the bootstrap verification.
 *
 * @public
 */
export interface IAgentsOptions {
    /**
     * Writes drifted projections, or checks projections, skill pins and bootstrap links.
     *
     * @public
     */
    readonly mode: 'write' | 'check';

    /**
     * Product name used in generated instructions, such as `Presenter`.
     *
     * @public
     */
    readonly product: string;

    /**
     * Prefix of the derived role skills, such as `presenter` for `presenter-architect`.
     *
     * @public
     */
    readonly skillPrefix: string;

    /**
     * Reviewed full Git commit that both upstream skill pins must reference.
     * Required in check mode.
     *
     * @public
     */
    readonly skillCommit?: string;

    /**
     * Workspace-relative Markdown documents whose relative links must resolve.
     * Required in check mode.
     *
     * @public
     */
    readonly linkedDocuments?: readonly string[];
}
