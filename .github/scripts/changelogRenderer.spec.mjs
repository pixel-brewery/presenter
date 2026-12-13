import { expect, it } from 'vitest';
import PrivateReferenceChangelogRenderer, {
    redactPrivateReferences,
} from './changelogRenderer.mjs';
import { excluded } from './findPrivateReferences.mjs';

it('replaces an excluded identifier and the letters and digits that follow it, in any case', () => {
    const text = 'Hand over to Internal-Product365 and internal-product.';

    const result = redactPrivateReferences(text, ['internal-product']);

    expect(result).toBe('Hand over to [private] and [private].');
});

it('renders a changelog entry without the excluded identifiers of the public source check', async () => {
    const name = `${excluded[0].toUpperCase()}365`;
    const renderer = new PrivateReferenceChangelogRenderer({
        changes: [
            {
                type: 'feat',
                scope: 'ui',
                description: `hand components over to ${name}`,
                body: '',
                isBreaking: false,
                githubReferences: [],
                authors: [],
                shortHash: 'abc1234',
                revertedHashes: [],
                affectedProjects: '*',
            },
        ],
        changelogEntryVersion: '1.0.0',
        project: null,
        entryWhenNoChanges: false,
        isVersionPlans: false,
        changelogRenderOptions: {
            authors: false,
            commitReferences: false,
            versionTitleDate: false,
        },
        conventionalCommitsConfig: {
            types: {
                feat: { semverBump: 'minor', changelog: { title: 'Features', hidden: false } },
            },
        },
        remoteReleaseClient: { getRemoteRepoData: () => null },
    });

    const result = await renderer.render();

    expect(result).toContain('hand components over to [private]');
    expect(result.toLowerCase()).not.toContain(excluded[0]);
});
