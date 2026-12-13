// #region Imports

import {
    CommandBinding,
    type CommandBindings,
    type ICommandBindingOptions,
} from '@pixel-brewery/presenter-browser';
import { effect, signal, type Signal } from '@preact/signals-core';
import { untrack } from 'svelte';

// #endregion

/**
 * A `CommandBinding` whose disabled state follows the bound `click` command reactively; the
 * shared owner behind {@link commandAction} and {@link commandAttachment}.
 *
 * @remarks
 * `reflectDisabledState()` runs in a Preact `effect`, which tracks `canExecute` of every command
 * created on the Svelte reactivity (its signals are Preact signals underneath). A `.svelte.ts` module
 * with `$effect` would tie the reflection to a component effect scope and fail when an action or
 * attachment is used imperatively; the Preact effect is owned by this binding and stopped by
 * {@link SvelteCommandBinding.dispose}. Every Svelte-facing step runs untracked, so reading a gate never
 * subscribes the surrounding template, action or attachment effect.
 *
 * @internal
 */
export class SvelteCommandBinding {
    // #region Fields

    private readonly _binding: CommandBinding;
    private readonly _revision: Signal<number> = signal(0);
    private _options: ICommandBindingOptions;
    private _stopReflection: (() => void) | undefined;

    // #endregion

    // #region Ctor

    /**
     * Attaches the bindings and starts reflecting the disabled state.
     *
     * @public
     * @param element - The host element.
     * @param bindings - The event-to-command bindings to attach.
     * @param options - Parameter, event handling and disabled options.
     * @throws Error when an event name contains modifier syntax; nothing is attached.
     */
    public constructor(
        element: HTMLElement,
        bindings: CommandBindings,
        options: ICommandBindingOptions,
    ) {
        this._options = options;
        this._binding = new CommandBinding(element, () => this._options, 'command');

        untrack(() => {
            this._binding.update(bindings);
            this._stopReflection = effect(() => {
                void this._revision.value;
                this._binding.reflectDisabledState();
            });
        });
    }

    // #endregion

    // #region Methods

    /**
     * Replaces the bindings and options and reflects the disabled state for them.
     *
     * @public
     * @param bindings - The event-to-command bindings to attach.
     * @param options - Parameter, event handling and disabled options.
     * @throws Error when an event name contains modifier syntax; the previous bindings and options stay active.
     */
    public update(bindings: CommandBindings, options: ICommandBindingOptions): void {
        untrack(() => {
            this._binding.update(bindings);
            this._options = options;
            this._revision.value++;
        });
    }

    /**
     * Stops the reflection and removes every attached listener. Repeated calls are ignored.
     *
     * @public
     */
    public dispose(): void {
        this._stopReflection?.();
        this._stopReflection = undefined;
        this._binding.dispose();
    }

    // #endregion
}
