// #region Imports
import { readFile } from 'node:fs/promises';
import type { IAgentRole } from './interfaces/IAgentRole.js';
import type { IAgentServer } from './interfaces/IAgentServer.js';
import type { IAgentSources } from './interfaces/IAgentSources.js';
import { resolveWorkspaceFile } from './resolveWorkspaceFile.js';
// #endregion

/**
 * Reads and validates the canonical agent sources of a workspace.
 *
 * @remarks Sources are `AGENTS.md`, the roles and Codex subagents in `.agents/config.json`
 * and the stdio servers in `.vscode/mcp.json`. The registry must define exactly the
 * workspace Mosaik and Nx servers. Each role must name its `<prefix>-<role>` skill and both
 * the upstream base and the derived skill must exist.
 *
 * @param root - Absolute workspace root.
 * @param skillPrefix - Prefix of the derived role skills, such as `presenter`.
 * @returns The validated roles, servers and Codex subagents.
 * @throws When a source is missing, malformed or deviates from the supported contract.
 *
 * @public
 */
export async function readAgentSources(root: string, skillPrefix: string): Promise<IAgentSources> {
    const read = async (name: string): Promise<string> =>
        readFile((await resolveWorkspaceFile(root, name)).path, 'utf8');
    const configuration = JSON.parse(await read('.agents/config.json')) as {
        readonly roles?: Record<string, IAgentRole | undefined>;
        readonly codexSubagents?: Record<string, unknown>;
    };
    const registry = JSON.parse(await read('.vscode/mcp.json')) as {
        readonly servers?: Record<string, IAgentServer | undefined>;
    };
    const servers = Object.entries(registry.servers ?? {});
    const serverCommands: Record<string, readonly string[]> = {
        mosaik: ['exec', 'mosaik-mcp'],
        'nx-mcp': ['nx', 'mcp'],
    };
    if (
        servers.length !== Object.keys(serverCommands).length ||
        servers.some(
            ([name, server]) =>
                !Object.hasOwn(serverCommands, name) ||
                Object.keys(server ?? {}).length !== 3 ||
                server?.type !== 'stdio' ||
                server.command !== 'yarn' ||
                JSON.stringify(server.args) !== JSON.stringify(serverCommands[name]),
        )
    ) {
        throw new Error('.vscode/mcp.json must define the workspace Mosaik and Nx stdio servers.');
    }

    const roleNames = ['architect', 'designer'] as const;
    const roles = configuration.roles;
    if (!roles || Object.keys(roles).length !== roleNames.length) {
        throw new Error('.agents/config.json must define architecture and design roles.');
    }

    await read('AGENTS.md');
    for (const name of roleNames) {
        const role = roles[name];
        if (
            role?.skill !== `${skillPrefix}-${name}` ||
            typeof role.description !== 'string' ||
            !role.description.trim()
        ) {
            throw new Error(`Invalid ${name} definition in .agents/config.json.`);
        }
        await read(`.agents/skills/${name}/SKILL.md`);
        await read(`.agents/skills/${role.skill}/SKILL.md`);
    }

    const codexSubagents = Object.entries(configuration.codexSubagents ?? {});
    for (const [name, description] of codexSubagents) {
        if (
            !/^[a-z][a-z0-9-]*$/.test(name) ||
            (roleNames as readonly string[]).includes(name) ||
            typeof description !== 'string' ||
            !description.trim()
        ) {
            throw new Error(`Invalid Codex subagent definition: ${name}.`);
        }
        await read(`.codex/agents/${name}.toml`);
    }

    return {
        roles: { architect: roles['architect']!, designer: roles['designer']! },
        servers: servers.map(([name, server]) => [name, server!] as const),
        codexSubagents: codexSubagents.map(
            ([name, description]) => [name, String(description)] as const,
        ),
    };
}
