// #region Imports

import type { Command } from '@pixel-brewery/presenter-core';
import type { CommandBindings } from './CommandBindings.js';
import type { ICommandBindingOptions } from './interfaces/ICommandBindingOptions.js';

// #endregion

/**
 * Binds commands to the events of one host element, independent of any UI framework.
 *
 * @remarks
 * The binding is an explicit event-to-command map rather than one command per event, so a single
 * element can answer several events without stacking bindings. Modifier syntax such as
 * `keydown.enter` is rejected: plain DOM listeners are attached, and a modifier event would silently
 * never fire.
 *
 * The command parameter is resolved in order: an explicit `parameter` wins, then `parameterFromEvent`,
 * then the `detail` of a `CustomEvent`, and finally the event itself. The default action is prevented
 * and propagation stopped before the gate is checked, both unless disabled through the options.
 *
 * A `click` command that cannot execute disables its host, so a click is never swallowed silently.
 * Framework adapters call {@link CommandBinding.update} when the bindings change and
 * {@link CommandBinding.reflectDisabledState} from a reactive effect, so the host follows
 * `canExecute`.
 *
 * @public
 *
 * @example
 * ```typescript
 * const binding = new CommandBinding(button, () => ({ parameter: order }));
 * binding.update({ click: presenter.saveCommand });
 * ```
 */
export class CommandBinding {
    // #region Fields

    private readonly _element: HTMLElement;
    private readonly _readOptions: () => ICommandBindingOptions;
    private readonly _errorSource: string;
    private readonly _listeners: Map<string, EventListener> = new Map<string, EventListener>();
    private _bindings: CommandBindings = {};

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `CommandBinding` class.
     *
     * @public
     * @param element - The host element the listeners are attached to.
     * @param readOptions - Reads the current options; called for every event and disabled-state reflection.
     * @param errorSource - Name that prefixes validation errors, typically the adapter's binding name.
     */
    public constructor(
        element: HTMLElement,
        readOptions: () => ICommandBindingOptions = (): ICommandBindingOptions => ({}),
        errorSource: string = 'CommandBinding',
    ) {
        this._element = element;
        this._readOptions = readOptions;
        this._errorSource = errorSource;
    }

    // #endregion

    // #region Properties

    /**
     * The bindings currently attached.
     *
     * @public
     * @readonly
     */
    public get bindings(): CommandBindings {
        return this._bindings;
    }

    // #endregion

    // #region Methods

    /**
     * Validates the bindings and replaces every attached listener with listeners for them.
     *
     * @public
     * @param bindings - The event-to-command bindings to attach.
     * @throws Error when an event name contains modifier syntax (`.`); the previous listeners stay attached.
     */
    public update(bindings: CommandBindings): void {
        this.validateBindings(bindings);
        this.detachAll();
        this.attachAll(bindings);
        this._bindings = bindings;
    }

    /**
     * Disables a host whose `click` command cannot execute, combined with the element's own disabled
     * option. Hosts without a `disabled` property and bindings without `click` are left untouched.
     *
     * @remarks
     * Reads `canExecute()` of the `click` command, so calling this from a reactive effect re-runs it
     * when the gate changes.
     *
     * @public
     * @param bindings - The bindings to reflect; defaults to the bindings last passed to {@link CommandBinding.update}.
     */
    public reflectDisabledState(bindings: CommandBindings = this._bindings): void {
        const clickCommand = bindings['click'];
        const element = this._element as HTMLElement & { disabled?: boolean };

        if (!clickCommand || !('disabled' in element)) {
            return;
        }

        const disabled = this._readOptions().disabled === true || !clickCommand.canExecute();

        if (element.disabled !== disabled) {
            element.disabled = disabled;
        }
    }

    /**
     * Removes every listener this binding attached.
     *
     * @public
     */
    public dispose(): void {
        this.detachAll();
        this._bindings = {};
    }

    /**
     * Attaches one listener per bound event.
     *
     * @param bindings - The event-to-command bindings to attach.
     */
    private attachAll(bindings: CommandBindings): void {
        for (const [eventName, command] of Object.entries(bindings)) {
            const handler: EventListener = (event) => this.handleEvent(event, command);

            this._element.addEventListener(eventName, handler);
            this._listeners.set(eventName, handler);
        }
    }

    /**
     * Removes every attached listener.
     */
    private detachAll(): void {
        for (const [eventName, handler] of this._listeners) {
            this._element.removeEventListener(eventName, handler);
        }

        this._listeners.clear();
    }

    /**
     * Runs the command bound to the raised event, if it can execute.
     *
     * @param event - The raised event.
     * @param command - The command bound to it.
     */
    private handleEvent(event: Event, command: Command<unknown>): void {
        const options = this._readOptions();

        if (options.preventDefault ?? true) {
            event.preventDefault();
        }

        if (options.stopPropagation ?? true) {
            event.stopPropagation();
        }

        if (!command.canExecute()) {
            return;
        }

        command.execute(options.parameter ?? this.resolveCommandParameter(event, options));
    }

    /**
     * Resolves the parameter an event hands to its command.
     *
     * @param event - The raised event.
     * @param options - The current options.
     * @returns The command parameter.
     */
    private resolveCommandParameter(event: Event, options: ICommandBindingOptions): unknown {
        if (options.parameterFromEvent) {
            return options.parameterFromEvent(event);
        }

        return typeof CustomEvent !== 'undefined' && event instanceof CustomEvent
            ? event.detail
            : event;
    }

    /**
     * Rejects bindings that cannot be honored.
     *
     * @param bindings - The event-to-command bindings to check.
     */
    private validateBindings(bindings: CommandBindings): void {
        for (const eventName of Object.keys(bindings)) {
            if (eventName.includes('.')) {
                throw new Error(
                    `${this._errorSource}: modifier events are not supported ("${eventName}"); bind a plain DOM or custom event.`,
                );
            }
        }
    }

    // #endregion
}
