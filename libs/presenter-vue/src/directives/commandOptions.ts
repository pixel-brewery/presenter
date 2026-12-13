// #region Imports

import type { CommandBindings, ICommandBindingOptions } from '@pixel-brewery/presenter-browser';
import { CommandDirectiveOptions } from './CommandDirectiveOptions.js';

// #endregion

/**
 * Combines an event-to-command map with binding options for the {@link vCommand} directive.
 *
 * @remarks
 * The options mirror the inputs of the Angular command directive: `parameter` overrides whatever the
 * event carries (`null` and `undefined` fall through), `parameterFromEvent` derives the parameter
 * from the event, `preventDefault` and `stopPropagation` default to `true`, and `disabled` keeps the
 * host disabled in addition to a `click` command that cannot execute.
 *
 * @public
 * @param bindings - The event-to-command map, for example `{ click: save }`.
 * @param options - The binding options; defaults to none.
 * @returns The directive value.
 *
 * @example
 * ```html
 * <button v-command="commandOptions({ click: presenter.openCommand }, { parameter: order.id })">Open</button>
 * ```
 */
export function commandOptions(
    bindings: CommandBindings,
    options: ICommandBindingOptions = {},
): CommandDirectiveOptions {
    return new CommandDirectiveOptions(bindings, options);
}
