/**
 * Describes one canonical agent role from `.agents/config.json`.
 *
 * @public
 */
export interface IAgentRole {
    /**
     * Name of the derived skill under `.agents/skills` that the role applies.
     *
     * @public
     */
    readonly skill: string;

    /**
     * Nonempty one-line description projected into every client's agent definition.
     *
     * @public
     */
    readonly description: string;
}
