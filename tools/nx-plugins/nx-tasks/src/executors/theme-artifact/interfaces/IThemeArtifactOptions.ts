/**
 * Selects generation or drift validation of the project website theme.
 *
 * @public
 */
export interface IThemeArtifactOptions {
    /**
     * Writes the owned JSON artifact or verifies its exact current value.
     *
     * @public
     */
    readonly mode: 'write' | 'check';

    /**
     * Primary accent from which the light and dark primary palettes are generated.
     *
     * @public
     */
    readonly accent: string;

    /**
     * Workspace-relative path of the generated theme JSON.
     *
     * @public
     */
    readonly output: string;
}
