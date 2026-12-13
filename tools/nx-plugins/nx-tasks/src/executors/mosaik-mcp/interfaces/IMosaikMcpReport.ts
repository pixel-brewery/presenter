/**
 * Reports a completed protocol check of the installed Mosaik MCP server.
 *
 * @public
 */
export interface IMosaikMcpReport {
    /**
     * Installed package version, equal to the exact root pin.
     *
     * @public
     */
    readonly version: string;

    /**
     * Number of tools the server listed.
     *
     * @public
     */
    readonly tools: number;
}
