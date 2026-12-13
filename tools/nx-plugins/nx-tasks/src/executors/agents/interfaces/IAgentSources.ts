// #region Imports
import type { IAgentRole } from './IAgentRole.js';
import type { IAgentServer } from './IAgentServer.js';
// #endregion

/**
 * Holds the validated canonical sources from which every client projection is rendered.
 *
 * @public
 */
export interface IAgentSources {
    /**
     * The architecture and design roles keyed by role name.
     *
     * @public
     */
    readonly roles: Readonly<Record<'architect' | 'designer', IAgentRole>>;

    /**
     * MCP servers in registry order as name and definition pairs.
     *
     * @public
     */
    readonly servers: readonly (readonly [string, IAgentServer])[];

    /**
     * Additional Codex subagents as name and description pairs. Their configuration
     * files are installed by their owning tool and only referenced here.
     *
     * @public
     */
    readonly codexSubagents: readonly (readonly [string, string])[];
}
