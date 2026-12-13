// #region Imports

import type { DirectiveBinding, ObjectDirective, VNode } from 'vue';
import { CommandDirectiveController } from './CommandDirectiveController.js';
import type { CommandDirectiveValue } from './CommandDirectiveValue.js';

// #endregion

const controllers: WeakMap<HTMLElement, CommandDirectiveController> = new WeakMap<
    HTMLElement,
    CommandDirectiveController
>();

/**
 * Reads the host element's own `disabled` binding with Vue's boolean attribute semantics.
 *
 * @param vnode - The element's current virtual node.
 * @returns `true` when the element binds a truthy `disabled` or the empty boolean attribute.
 */
function readHostDisabled(vnode: VNode): boolean {
    const disabled: unknown = vnode.props?.['disabled'];

    return disabled === '' || Boolean(disabled);
}

/**
 * Rejects Vue directive arguments and modifiers, which this directive would otherwise ignore.
 *
 * @param binding - The directive binding.
 */
function validateDirectiveBinding(binding: DirectiveBinding<CommandDirectiveValue>): void {
    if (binding.arg !== undefined || Object.keys(binding.modifiers).length > 0) {
        throw new Error(
            'vCommand: directive arguments and modifiers are not supported; pass options through commandOptions(bindings, options).',
        );
    }
}

/**
 * Binds commands to the events of its host element (`v-command`).
 *
 * @remarks
 * The value is an explicit event-to-command map, so one element can answer several events:
 * `v-command="{ click: presenter.saveCommand }"`. Options travel with {@link commandOptions}:
 * `v-command="commandOptions({ click: open }, { parameter: id })"`. Event modifier syntax such as
 * `keydown.enter`, Vue directive arguments and directive modifiers are rejected with a `vCommand:`
 * error instead of silently never firing.
 *
 * The command parameter resolves in order: the `parameter` option, then `parameterFromEvent`, then the
 * `detail` of a `CustomEvent`, and finally the event itself. The default action is prevented and
 * propagation stopped unless disabled through the options.
 *
 * A `click` command that cannot execute disables its host, so a click is never swallowed silently;
 * the host's own `disabled` binding and the `disabled` option still apply. A post-flush
 * `watchEffect` follows the gate reactively. Listeners are re-attached only when the bound commands
 * change, and everything is released when the element unmounts. The DOM work is delegated to the
 * framework-neutral `CommandBinding` of `@pixel-brewery/presenter-browser`.
 *
 * Register it globally with `app.directive('command', vCommand)`, or import it into
 * `<script setup>`, where the `vCommand` name makes it available as `v-command`.
 *
 * @public
 *
 * @example
 * ```html
 * <button type="button" v-command="{ click: presenter.saveCommand }">Save</button>
 * ```
 */
export const vCommand: ObjectDirective<HTMLElement, CommandDirectiveValue> = {
    mounted(
        element: HTMLElement,
        binding: DirectiveBinding<CommandDirectiveValue>,
        vnode: VNode,
    ): void {
        validateDirectiveBinding(binding);

        const controller = new CommandDirectiveController(element);

        controllers.set(element, controller);
        controller.mount(binding.value, readHostDisabled(vnode));
    },
    updated(
        element: HTMLElement,
        binding: DirectiveBinding<CommandDirectiveValue>,
        vnode: VNode,
    ): void {
        controllers.get(element)?.update(binding.value, readHostDisabled(vnode));
    },
    unmounted(element: HTMLElement): void {
        controllers.get(element)?.dispose();
        controllers.delete(element);
    },
};
