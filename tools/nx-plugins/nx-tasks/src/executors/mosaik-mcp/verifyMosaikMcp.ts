// #region Imports
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import type { IMosaikMcpOptions } from './interfaces/IMosaikMcpOptions.js';
import type { IMosaikMcpReport } from './interfaces/IMosaikMcpReport.js';
// #endregion

/**
 * Starts the registered Mosaik MCP server and verifies its catalog over stdio JSON-RPC.
 *
 * @remarks The installed package must match its exact root pin. The check initializes the
 * protocol, lists the tools, requires the expected catalog tools and calls
 * `get_studio_authoring_rules`. The server process is always stopped afterwards. No network
 * fallback is attempted.
 *
 * @param root - Workspace root used as the server's working directory.
 * @param options - Registry server, pinned package, expected tools and request timeout.
 * @returns The installed version and the number of listed tools.
 * @throws When the pin, registry entry, process, protocol or catalog check fails.
 *
 * @public
 */
export async function verifyMosaikMcp(
    root: string,
    options: IMosaikMcpOptions,
): Promise<IMosaikMcpReport> {
    const registry = JSON.parse(await readFile(join(root, '.vscode/mcp.json'), 'utf8')) as {
        readonly servers?: Record<string, { command?: string; args?: string[] } | undefined>;
    };
    const workspace = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')) as {
        readonly devDependencies?: Record<string, string>;
    };
    const installed = JSON.parse(
        await readFile(join(root, 'node_modules', options.packageName, 'package.json'), 'utf8'),
    ) as { readonly version: string };
    if (installed.version !== workspace.devDependencies?.[options.packageName])
        throw new Error(`Installed ${options.packageName} does not match the exact workspace pin.`);

    const server = registry.servers?.[options.server];
    if (!server?.command || !Array.isArray(server.args))
        throw new Error(`.vscode/mcp.json does not register the ${options.server} server.`);
    const expected = options.expectedTools ?? [
        'get_studio_authoring_rules',
        'list_studio_templates',
        'list_studio_recipes',
        'get_component_docs',
        'get_component_anatomy',
        'get_framework_guide',
        'get_token_schema',
    ];
    const timeout = options.timeoutMs ?? 15_000;

    const child = spawn(server.command, server.args, {
        cwd: root,
        stdio: ['pipe', 'pipe', 'inherit'],
    });
    const exited = new Promise<void>((resolve) => {
        child.once('exit', () => resolve());
        child.once('error', () => resolve());
    });
    const lines = createInterface({ input: child.stdout });
    const pending = new Map<
        number,
        { resolve: (value: unknown) => void; reject: (error: Error) => void }
    >();
    let nextId = 0;
    const rejectPending = (error: Error): void => {
        for (const request of pending.values()) request.reject(error);
    };
    child.on('error', rejectPending);
    // A closed pipe is reported through the exit event or the request timeout.
    child.stdin.on('error', () => undefined);
    child.on('exit', (code, signal) =>
        rejectPending(new Error(`Mosaik MCP exited (${code ?? signal}).`)),
    );
    lines.on('line', (line) => {
        try {
            const message = JSON.parse(line) as {
                id?: number;
                error?: unknown;
                result?: unknown;
            };
            const request = message.id === undefined ? undefined : pending.get(message.id);
            if (message.error) request?.reject(new Error(JSON.stringify(message.error)));
            else request?.resolve(message.result);
        } catch (error) {
            rejectPending(error instanceof Error ? error : new Error(String(error)));
        }
    });
    const send = (message: Record<string, unknown>): void => {
        child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n');
    };
    const request = async <T>(method: string, params: unknown = {}): Promise<T> => {
        const id = ++nextId;
        let timer: NodeJS.Timeout | undefined;
        try {
            return (await new Promise<unknown>((resolve, reject) => {
                timer = setTimeout(
                    () => reject(new Error(`Mosaik MCP timed out on ${method}.`)),
                    timeout,
                );
                pending.set(id, { resolve, reject });
                send({ id, method, params });
            })) as T;
        } finally {
            clearTimeout(timer);
            pending.delete(id);
        }
    };

    try {
        await request('initialize', {
            protocolVersion: '2024-11-05',
            capabilities: {},
            clientInfo: { name: 'pixel-brewery-presenter-verification', version: '1' },
        });
        send({ method: 'notifications/initialized' });

        const listed = await request<{ tools?: { name: string }[] }>('tools/list');
        const names = new Set((listed.tools ?? []).map((tool) => tool.name));
        const missing = expected.filter((name) => !names.has(name));
        if (missing.length) throw new Error(`Mosaik MCP is missing tools ${missing.join(', ')}.`);

        const rules = await request<{ isError?: boolean; content?: unknown[] }>('tools/call', {
            name: 'get_studio_authoring_rules',
            arguments: {},
        });
        if (rules.isError || !rules.content?.length)
            throw new Error('Mosaik authoring rules are unavailable.');

        return { version: installed.version, tools: names.size };
    } finally {
        child.stdin.end();
        lines.close();
        if (child.exitCode === null && child.signalCode === null) child.kill();
        await exited;
    }
}
