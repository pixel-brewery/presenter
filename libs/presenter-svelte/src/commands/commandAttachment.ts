// #region Imports

import type { CommandBindings, ICommandBindingOptions } from '@pixel-brewery/presenter-browser';
import type { Attachment } from 'svelte/attachments';
import { SvelteCommandBinding } from './SvelteCommandBinding.js';

// #endregion

/**
 * Creates a Svelte attachment that binds commands to the events of its element.
 *
 * @remarks
 * Use it with `{@attach}` (Svelte 5.29 or later). The options mirror the Angular `ngpCommand`
 * directive: `parameter` wins over `parameterFromEvent`, then a `CustomEvent`'s `detail`, then the
 * event itself; `preventDefault` and `stopPropagation` default to `true`. A `click` command that cannot
 * execute disables its host, and `disabled` adds the element's own disabled state; pass it here
 * instead of a separate `disabled` attribute, which would overwrite the reflected state. The disabled
 * state follows `canExecute` reactively without re-running the attachment. When state read in the
 * `{@attach}` expression changes, Svelte tears the attachment down and attaches a new one. Modifier
 * events such as `keydown.enter` are rejected with an error prefixed `command` when the attachment
 * runs.
 *
 * @public
 * @param bindings - The event-to-command bindings, for example `{ click: presenter.saveCommand }`.
 * @param options - Parameter, event handling and disabled options.
 * @returns The attachment; its cleanup removes the listeners and stops the reflection.
 *
 * @example
 * ```svelte
 * <button type="button" {@attach commandAttachment({ click: presenter.saveCommand }, { parameter: order })}>Save</button>
 * ```
 */
export function commandAttachment(
    bindings: CommandBindings,
    options: ICommandBindingOptions = {},
): Attachment<HTMLElement> {
    return (element: HTMLElement): (() => void) => {
        const binding = new SvelteCommandBinding(element, bindings, options);

        return (): void => {
            binding.dispose();
        };
    };
}
