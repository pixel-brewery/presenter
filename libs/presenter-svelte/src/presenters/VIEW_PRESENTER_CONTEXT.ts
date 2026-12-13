/**
 * Svelte context key under which a component provides its view presenter to its descendants.
 *
 * @internal
 */
export const VIEW_PRESENTER_CONTEXT: unique symbol = Symbol(
    '@pixel-brewery/presenter-svelte.viewPresenter',
);
