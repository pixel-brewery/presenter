/**
 * Describes one stdio MCP server from the canonical `.vscode/mcp.json` registry.
 *
 * @public
 */
export interface IAgentServer {
    /**
     * Transport type; the workspace registry supports only `stdio`.
     *
     * @public
     */
    readonly type: 'stdio';

    /**
     * Executable started from the workspace root.
     *
     * @public
     */
    readonly command: string;

    /**
     * Literal arguments passed to the executable.
     *
     * @public
     */
    readonly args: readonly string[];
}
