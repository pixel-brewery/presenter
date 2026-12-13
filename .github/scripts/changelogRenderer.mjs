import changelogRenderer from 'nx/release/changelog-renderer';
import { excluded } from './findPrivateReferences.mjs';

const DefaultChangelogRenderer = changelogRenderer.default ?? changelogRenderer;
const escapePattern = (text) => text.replace(/[\\^$.*+?()[\]{}|/]/gu, '\\$&');

/** Replaces each excluded project identifier, with the letters and digits that follow it, by `[private]`. */
export function redactPrivateReferences(text, identifiers = excluded) {
    return identifiers.reduce(
        (safe, identifier) =>
            safe.replace(
                new RegExp(`${escapePattern(identifier)}[\\p{L}\\p{N}]*`, 'giu'),
                '[private]',
            ),
        text,
    );
}

/**
 * Renders changelog entries like the default Nx renderer and keeps excluded project identifiers out of them, so a
 * commit subject that names one cannot fail the public source check of a release.
 */
export default class PrivateReferenceChangelogRenderer extends DefaultChangelogRenderer {
    async render() {
        return redactPrivateReferences(await super.render());
    }
}
