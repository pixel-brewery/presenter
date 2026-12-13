// #region Imports

import {
    CommandBinding,
    type CommandBindings,
    type ICommandBindingOptions,
} from '@pixel-brewery/presenter-browser';
import type { Command } from '@pixel-brewery/presenter-core';
import { shallowRef, watchEffect, type ShallowRef, type WatchHandle } from 'vue';
import { CommandDirectiveOptions } from './CommandDirectiveOptions.js';
import type { CommandDirectiveValue } from './CommandDirectiveValue.js';

// #endregion

const ERROR_SOURCE = 'vCommand';

/**
 * Determines whether a value fulfils the command contract the binding invokes.
 *
 * @param value - The candidate.
 * @returns `true` when `value` exposes `execute` and `canExecute` functions.
 */
function isCommand(value: unknown): value is Command<unknown> {
    return (
        typeof value === 'object' &&
        value !== null &&
        typeof (value as Partial<Command<unknown>>).execute === 'function' &&
        typeof (value as Partial<Command<unknown>>).canExecute === 'function'
    );
}

/**
 * Determines whether two event-to-command maps bind the same commands to the same events.
 *
 * @param left - The first map.
 * @param right - The second map.
 * @returns `true` when both maps have the same events and command instances.
 */
function haveSameBindings(left: CommandBindings, right: CommandBindings): boolean {
    const leftEvents = Object.keys(left);

    return (
        leftEvents.length === Object.keys(right).length &&
        leftEvents.every(
            (eventName) => Object.hasOwn(right, eventName) && left[eventName] === right[eventName],
        )
    );
}

/**
 * Owns the `CommandBinding` of one element bound with the `v-command` directive.
 *
 * @remarks
 * Mediates between Vue's directive hooks and the framework-neutral binding: it resolves and
 * validates the directive value, re-attaches listeners only when the bound commands change, and runs
 * a post-flush `watchEffect` that reflects the `click` command's gate on the host. The effect reads
 * the current bindings from a shallow ref, so it follows a swapped command's gate as well.
 *
 * @internal
 */
export class CommandDirectiveController {
    // #region Fields

    private readonly _binding: CommandBinding;
    private readonly _bindings: ShallowRef<CommandBindings> = shallowRef<CommandBindings>({});
    private _options: ICommandBindingOptions = {};
    private _hostDisabled: boolean = false;
    private _stopReflection: WatchHandle | undefined = undefined;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `CommandDirectiveController` class.
     *
     * @public
     * @param element - The element the directive is bound to.
     */
    public constructor(element: HTMLElement) {
        this._binding = new CommandBinding(element, () => this.readOptions(), ERROR_SOURCE);
    }

    // #endregion

    // #region Methods

    /**
     * Starts reflecting the disabled state and applies the initial directive value.
     *
     * @public
     * @param value - The directive value.
     * @param hostDisabled - Whether the element's own `disabled` binding is set.
     * @throws Error when the value is not a valid directive value or binds a modifier event.
     */
    public mount(value: CommandDirectiveValue, hostDisabled: boolean): void {
        this._stopReflection ??= watchEffect(
            () => {
                // Reading the ref re-runs the effect when the bindings, and with them the `click` gate, are swapped.
                void this._bindings.value;
                this._binding.reflectDisabledState();
            },
            { flush: 'post' },
        );

        this.update(value, hostDisabled);
    }

    /**
     * Applies a new directive value; listeners are re-attached only when the bound commands changed.
     *
     * @public
     * @param value - The directive value.
     * @param hostDisabled - Whether the element's own `disabled` binding is set.
     * @throws Error when the value is not a valid directive value or binds a modifier event; the
     * previous listeners stay attached.
     */
    public update(value: CommandDirectiveValue, hostDisabled: boolean): void {
        const { bindings, options } = this.resolveValue(value);

        this._options = options;
        this._hostDisabled = hostDisabled;

        if (!haveSameBindings(bindings, this._binding.bindings)) {
            this._binding.update(bindings);
            this._bindings.value = bindings;
        }

        // Runs after Vue patched the host's own props, so the combined disabled state wins over them.
        this._binding.reflectDisabledState();
    }

    /**
     * Stops the disabled-state effect and removes every listener.
     *
     * @public
     */
    public dispose(): void {
        this._stopReflection?.();
        this._stopReflection = undefined;
        this._binding.dispose();
        this._bindings.value = {};
    }

    /**
     * Reads the options the binding applies, combining the `disabled` option with the host's own
     * `disabled` binding.
     *
     * @returns The current binding options.
     */
    private readOptions(): ICommandBindingOptions {
        return {
            ...this._options,
            disabled: this._options.disabled === true || this._hostDisabled,
        };
    }

    /**
     * Splits and validates a directive value.
     *
     * @param value - The directive value.
     * @returns The event-to-command map and its options.
     */
    private resolveValue(value: CommandDirectiveValue): {
        readonly bindings: CommandBindings;
        readonly options: ICommandBindingOptions;
    } {
        if (value === null || value === undefined) {
            return { bindings: {}, options: {} };
        }

        if (value instanceof CommandDirectiveOptions) {
            this.validateBindings(value.bindings);

            return { bindings: value.bindings, options: value.options };
        }

        this.validateBindings(value);

        return { bindings: value, options: {} };
    }

    /**
     * Rejects anything but a plain event-to-command map.
     *
     * @param bindings - The candidate map.
     */
    private validateBindings(bindings: unknown): void {
        if (typeof bindings !== 'object' || bindings === null || isCommand(bindings)) {
            throw new Error(
                `${ERROR_SOURCE}: bind an event-to-command map such as { click: command } or commandOptions(bindings, options).`,
            );
        }

        for (const [eventName, command] of Object.entries(bindings)) {
            if (!isCommand(command)) {
                throw new Error(
                    `${ERROR_SOURCE}: the binding for "${eventName}" is not a command.`,
                );
            }
        }
    }

    // #endregion
}
