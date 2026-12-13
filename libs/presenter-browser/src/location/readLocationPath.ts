/**
 * Reads the path of the current browser location, for a `ViewMentionRegistry` outside a router.
 *
 * @remarks
 * Returns an empty string where no `location` global exists, for example during server rendering.
 *
 * @public
 * @returns The current `pathname`, or an empty string without a browser location.
 */
export function readLocationPath(): string {
    return typeof location === 'undefined' ? '' : location.pathname;
}
