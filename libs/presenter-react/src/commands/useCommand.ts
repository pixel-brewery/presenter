// #region Imports

import {
    CommandBinding,
    type CommandBindings,
    type ICommandBindingOptions,
} from '@pixel-brewery/presenter-browser';
import { effect, signal, type Signal } from '@preact/signals-core';
import { useCallback, useLayoutEffect, useRef, useState, type RefCallback } from 'react';

// #endregion

/**
 * Whether two binding maps bind the same commands to the same events.
 *
 * @param left - The bindings currently attached.
 * @param right - The bindings of the latest render.
 * @returns `true` when both maps hold the same event names and command references.
 */
function hasSameBindings(left: CommandBindings, right: CommandBindings): boolean {
    const leftEvents = Object.keys(left);

    return (
        leftEvents.length === Object.keys(right).length &&
        leftEvents.every(
            (eventName) => Object.hasOwn(right, eventName) && left[eventName] === right[eventName],
        )
    );
}

/**
 * Binds presenter commands to the events of the element that receives the returned ref.
 *
 * @remarks
 * The ref callback owns a `CommandBinding` for as long as React keeps the element attached and
 * disposes it through React 19's ref cleanup, which removes every listener. When the bindings change
 * the listeners are replaced; an inline binding map with the same commands keeps them. The `disabled`
 * property of a host bound to `click` follows the command's `canExecute` reactively, combined with the
 * `disabled` option, so pass `disabled` here rather than as an element property.
 *
 * The command parameter is resolved as in every adapter: `parameter`, then `parameterFromEvent`, then
 * a `CustomEvent`'s `detail`, then the event. The default action is prevented and propagation stopped
 * unless `preventDefault` or `stopPropagation` is `false`. Options are read when an event fires, so
 * they always reflect the latest render.
 *
 * @public
 * @param bindings - Event-to-command map, for example `{ click: presenter.saveCommand }`.
 * @param options - Parameter resolution, event handling and the element's own disabled state.
 * @returns A stable ref callback to place on the host element.
 * @throws Error when an event name uses modifier syntax such as `keydown.enter`; the message starts with `useCommand`.
 *
 * @example
 * ```typescript
 * const saveRef = useCommand({ click: presenter.saveCommand }, { parameter: order });
 * return createElement('button', { ref: saveRef }, 'Save');
 * ```
 */
export function useCommand(
    bindings: CommandBindings,
    options: ICommandBindingOptions = {},
): RefCallback<HTMLElement> {
    const latestBindings = useRef<CommandBindings>(bindings);
    const latestOptions = useRef<ICommandBindingOptions>(options);
    const attached = useRef<CommandBinding | null>(null);
    const [revision] = useState<Signal<number>>(() => signal(0));

    useLayoutEffect(() => {
        latestBindings.current = bindings;
        latestOptions.current = options;

        const binding = attached.current;

        if (binding && !hasSameBindings(binding.bindings, bindings)) {
            binding.update(bindings);
        }

        revision.value += 1;
    });

    return useCallback(
        (element: HTMLElement | null): (() => void) | undefined => {
            if (element === null) {
                return undefined;
            }

            const binding = new CommandBinding(element, () => latestOptions.current, 'useCommand');

            binding.update(latestBindings.current);
            attached.current = binding;

            const stopReflecting = effect(() => {
                void revision.value;
                binding.reflectDisabledState();
            });

            return (): void => {
                stopReflecting();
                binding.dispose();

                if (attached.current === binding) {
                    attached.current = null;
                }
            };
        },
        [revision],
    );
}
