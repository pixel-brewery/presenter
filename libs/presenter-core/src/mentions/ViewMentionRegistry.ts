// #region Imports

import type { IViewMentionOption } from './interfaces/IViewMentionOption.js';
import type { IViewMentionRegistry } from './interfaces/IViewMentionRegistry.js';
import type { IViewMentionSource } from './interfaces/IViewMentionSource.js';

// #endregion

/**
 * Tracks active presenter contributions and selects mentions for the current route.
 *
 * @remarks
 * The registry reads the current path through the reader it receives, so each adapter supplies its
 * router or the browser location. A query string in the path is ignored.
 *
 * @public
 */
export class ViewMentionRegistry implements IViewMentionRegistry {
    // #region Fields

    private readonly _sources: Set<IViewMentionSource> = new Set<IViewMentionSource>();
    private readonly _readPath: () => string;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `ViewMentionRegistry` class.
     *
     * @public
     * @param readPath - Reads the current route path; a trailing query string is ignored.
     */
    public constructor(readPath: () => string) {
        this._readPath = readPath;
    }

    // #endregion

    // #region Properties

    /**
     * Key of the most recently registered source matching the current route.
     *
     * @public
     * @readonly
     */
    public get activeViewKey(): string | null {
        return this.activeSource()?.viewKey ?? null;
    }

    // #endregion

    // #region Methods

    /**
     * Registers a source until its presenter releases it.
     *
     * @public
     * @param source - The presenter-owned source to register.
     * @returns A callback that releases the registration.
     */
    public register(source: IViewMentionSource): () => void {
        this._sources.add(source);

        return (): void => {
            this._sources.delete(source);
        };
    }

    /**
     * Returns up to fifty current items whose labels contain the query, ignoring case.
     *
     * @public
     * @param query - The label fragment to match.
     * @returns Matching resources from the source selected for the current route.
     */
    public items(query: string): ReadonlyArray<IViewMentionOption> {
        const source = this.activeSource();

        if (!source) {
            return [];
        }

        const normalized = query.trim().toLocaleLowerCase();

        return source
            .items()
            .filter((item) => item.label.toLocaleLowerCase().includes(normalized))
            .slice(0, 50);
    }

    /**
     * Selects the most recent contribution whose route prefix contains the current path.
     *
     * @returns The selected source, if any.
     */
    private activeSource(): IViewMentionSource | undefined {
        const path = this._readPath().split('?')[0] ?? '';

        return [...this._sources]
            .reverse()
            .find(
                (source) =>
                    path === source.routePrefix || path.startsWith(`${source.routePrefix}/`),
            );
    }

    // #endregion
}
