/**
 * Selects the registered Mosaik MCP server and the evidence its check requires.
 *
 * @public
 */
export interface IMosaikMcpOptions {
    /**
     * Server name in the canonical `.vscode/mcp.json` registry.
     *
     * @public
     */
    readonly server: string;

    /**
     * Package whose installed version must equal its exact root development pin.
     *
     * @public
     */
    readonly packageName: string;

    /**
     * Tools the server must list. Defaults to the Studio and component catalog tools used
     * by the design workflow.
     *
     * @public
     */
    readonly expectedTools?: readonly string[];

    /**
     * Maximum time in milliseconds for each protocol request. Defaults to 15000.
     *
     * @public
     */
    readonly timeoutMs?: number;
}
