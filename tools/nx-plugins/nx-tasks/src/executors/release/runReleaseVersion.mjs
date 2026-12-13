// #region Imports
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { workspacePackages } from '../../packages/workspacePackages.mjs';
// #endregion

const specifierPattern = /^(?:patch|minor|major|(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))$/u;
const exactPattern = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/u;

/**
 * Decides the Nx release arguments for one coordinated version.
 *
 * @param input - The requested increment or exact version, whether a `v*` tag is merged into HEAD,
 * whether a first release is forced and the common version of the packages on disk.
 * @returns The specifier and the `--first-release` decision passed to `nx release`.
 * @throws An Error for an unsupported specifier or a missing common version on disk.
 * @remarks Without a merged release tag the first release publishes the version on disk, so packages
 * authored at 0.1.0 release 0.1.0 instead of the patch increment 0.1.1. An exact version always wins.
 * Every later release bumps from the latest `v{version}` tag.
 * @internal
 */
export function resolveReleaseVersion({
    specifier = 'patch',
    tagged,
    forceFirstRelease = false,
    diskVersion,
}) {
    if (!specifierPattern.test(specifier ?? ''))
        throw new Error('Expected patch, minor, major or an exact stable version.');
    const firstRelease = forceFirstRelease || !tagged;
    if (!firstRelease || exactPattern.test(specifier)) return { specifier, firstRelease };
    if (!exactPattern.test(diskVersion ?? ''))
        throw new Error('The packages on disk do not share one stable version.');
    return { specifier: diskVersion, firstRelease };
}

/**
 * Reads the one version that every package of the fixed release group declares on disk.
 *
 * @param root - The workspace root.
 * @returns The common version, or undefined when the packages disagree.
 * @internal
 */
export function readDiskVersion(root) {
    const versions = new Set(workspacePackages(root).map(({ manifest }) => manifest.version));
    return versions.size === 1 ? [...versions][0] : undefined;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    const root = fileURLToPath(new URL('../../../../../../', import.meta.url));
    const flags = process.argv.slice(2).filter((value) => value.startsWith('--'));
    const values = process.argv.slice(2).filter((value) => !value.startsWith('--'));
    const unknown = flags.filter((flag) => !['--first-release', '--dry-run'].includes(flag));
    if (unknown.length > 0 || values.length > 1) {
        process.stderr.write(
            'Usage: release:version [patch|minor|major|x.y.z] [--first-release] [--dry-run]\n',
        );
        process.exit(1);
    }
    let tagged;
    try {
        tagged =
            execFileSync('git', ['tag', '--merged', 'HEAD', '--list', 'v[0-9]*'], {
                cwd: root,
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'ignore'],
            }).trim() !== '';
    } catch {
        // A repository without a commit has no merged tag.
        tagged = false;
    }
    const decision = resolveReleaseVersion({
        specifier: values[0],
        tagged,
        forceFirstRelease: flags.includes('--first-release'),
        diskVersion: readDiskVersion(root),
    });
    const args = [
        'run',
        'release:nx',
        decision.specifier,
        ...(decision.firstRelease ? ['--first-release'] : []),
        ...(flags.includes('--dry-run') ? ['--dry-run'] : []),
    ];
    process.stdout.write(
        `Release specifier ${decision.specifier}${decision.firstRelease ? ' (first release)' : ''}.\n`,
    );
    try {
        execFileSync('yarn', args, { cwd: root, stdio: 'inherit' });
    } catch {
        process.exit(1);
    }
}
