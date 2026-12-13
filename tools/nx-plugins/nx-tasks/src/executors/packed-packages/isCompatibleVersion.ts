/**
 * Decides whether a published dependency range admits the workspace's exact root pin.
 *
 * @remarks Supports exact versions, caret ranges and `||` alternatives of those forms.
 * Any other range syntax is rejected so that a published range cannot silently drift
 * from the version the workspace builds and tests with.
 *
 * @param range - Dependency range declared in the packed manifest.
 * @param pin - Exact `major.minor.patch` version pinned in the root manifest.
 * @returns Whether at least one alternative of the range admits the pin.
 *
 * @public
 */
export function isCompatibleVersion(range: string, pin: string | undefined): boolean {
    const parse = (value: string): readonly [number, number, number] | undefined => {
        const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/u.exec(value);
        return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : undefined;
    };
    const exact = pin === undefined ? undefined : parse(pin);
    if (!exact) return false;
    return range.split('||').some((alternative) => {
        const value = alternative.trim();
        if (value === pin) return true;
        if (!value.startsWith('^')) return false;
        const floor = parse(value.slice(1));
        if (!floor || floor[0] !== exact[0]) return false;
        if (floor[0] === 0) {
            if (floor[1] !== exact[1]) return false;
            return floor[1] === 0 ? exact[2] === floor[2] : exact[2] >= floor[2];
        }
        return exact[1] > floor[1] || (exact[1] === floor[1] && exact[2] >= floor[2]);
    });
}
