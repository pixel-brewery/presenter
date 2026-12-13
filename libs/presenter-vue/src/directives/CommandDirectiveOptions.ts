// #region Imports

import type { CommandBindings, ICommandBindingOptions } from '@pixel-brewery/presenter-browser';

// #endregion

/**
 * Value of the {@link vCommand} directive that carries binding options next to the event-to-command
 * map.
 *
 * @remarks
 * Create it with {@link commandOptions}. The directive tells it apart from a plain map by its class,
 * so an event may be named like any option without ambiguity.
 *
 * @public
 */
export class CommandDirectiveOptions {
    // #region Fields

    private readonly _bindings: CommandBindings;
    private readonly _options: ICommandBindingOptions;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `CommandDirectiveOptions` class.
     *
     * @public
     * @param bindings - The event-to-command map, for example `{ click: save }`.
     * @param options - The parameter, default-prevention, propagation and disabled settings.
     */
    public constructor(bindings: CommandBindings, options: ICommandBindingOptions) {
        this._bindings = bindings;
        this._options = options;
    }

    // #endregion

    // #region Properties

    /**
     * The event-to-command map.
     *
     * @public
     * @readonly
     */
    public get bindings(): CommandBindings {
        return this._bindings;
    }

    /**
     * The binding options; omitted settings keep their defaults.
     *
     * @public
     * @readonly
     */
    public get options(): ICommandBindingOptions {
        return this._options;
    }

    // #endregion
}
