// #region Imports

import type { ActionReturn } from 'svelte/action';
import type { ICommandActionParameter } from './interfaces/ICommandActionParameter.js';
import { SvelteCommandBinding } from './SvelteCommandBinding.js';

// #endregion

/**
 * Svelte action that binds commands to the events of its element.
 *
 * @remarks
 * The parameter carries the event-to-command `bindings` and the options of the Angular `ngpCommand`
 * directive: `parameter` wins over `parameterFromEvent`, then a `CustomEvent`'s `detail`, then the
 * event itself; `preventDefault` and `stopPropagation` default to `true`. A `click` command that cannot
 * execute disables its host, and `disabled` adds the element's own disabled state; pass it here
 * instead of a separate `disabled` attribute, which would overwrite the reflected state. The disabled
 * state follows `canExecute` reactively. Svelte calls `update` when the parameter changes and
 * `destroy` when the element is removed. Modifier events such as `keydown.enter` are rejected with an
 * error prefixed `command`.
 *
 * Exported as `commandAction` because the adapter's `command` is the command factory, as in the
 * Angular adapter.
 *
 * @public
 * @param element - The host element.
 * @param parameter - The bindings and options.
 * @returns The action's `update` and `destroy` hooks.
 * @throws Error when an event name contains modifier syntax.
 *
 * @example
 * ```svelte
 * <button type="button" use:commandAction={{ bindings: { click: presenter.saveCommand }, parameter: order }}>Save</button>
 * ```
 */
export function commandAction(
    element: HTMLElement,
    parameter: ICommandActionParameter,
): ActionReturn<ICommandActionParameter> {
    const binding = new SvelteCommandBinding(element, parameter.bindings, parameter);

    return {
        update: (next: ICommandActionParameter): void => {
            binding.update(next.bindings, next);
        },
        destroy: (): void => {
            binding.dispose();
        },
    };
}
