// #region Imports

import {
    afterRenderEffect,
    DestroyRef,
    Directive,
    effect,
    ElementRef,
    inject,
    input,
    model,
    type InputSignal,
    type ModelSignal,
} from '@angular/core';
import { CommandBinding, type CommandBindings } from '@pixel-brewery/presenter-browser';

// #endregion

/**
 * Binds commands to the events of the host element.
 *
 * @remarks
 * The binding is an explicit event-to-command map rather than one command per event, so a single
 * element can answer several events — a Mosaik control that raises both `click` and a custom
 * `revealed` event, for instance — without stacking directives. Modifier syntax such as
 * `keydown.enter` is deliberately rejected: this directive attaches plain DOM listeners, and a
 * modifier key would silently never fire.
 *
 * The command parameter is resolved in three steps: an explicit `presenterCommandParameter` wins, then
 * a mapper supplied through `presenterCommandParameterFromEvent`, then the `detail` of a
 * `CustomEvent`, and finally the event itself.
 *
 * A `click` command that cannot execute disables its host, so a click is never swallowed silently. A
 * `[disabled]` binding on the same element still applies: the host is disabled while either is true.
 * Commands that must stay clickable — for example to report why an action is not possible — keep
 * `canExecute` true and explain the reason when they run.
 *
 * The DOM behavior is implemented once by `CommandBinding` of `@pixel-brewery/presenter-browser`; this
 * directive drives it from Angular inputs and effects.
 *
 * @public
 *
 * @example
 * ```html
 * <button type="button" [presenterCommand]="{ click: save }">Save</button>
 * ```
 */
@Directive({
    selector: '[presenterCommand]',
    exportAs: 'presenterCommand',
})
export class CommandDirective {
    // #region Fields

    private readonly _binding: CommandBinding;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `CommandDirective` class.
     *
     * @public
     * @param elementRef - The host element the listeners are attached to.
     * @param destroyRef - The lifetime the listeners are bound to.
     */
    public constructor(
        elementRef: ElementRef<HTMLElement> = inject(ElementRef),
        destroyRef: DestroyRef = inject(DestroyRef),
    ) {
        this._binding = new CommandBinding(
            elementRef.nativeElement,
            () => ({
                parameter: this.commandParameter(),
                parameterFromEvent: this.commandParameterFromEvent(),
                preventDefault: this.preventDefault(),
                stopPropagation: this.stopPropagation(),
                disabled: this.disabled(),
            }),
            'CommandDirective',
        );

        effect(() => {
            this._binding.update(this.command());
        });

        // Runs after the host's own input bindings were written, so the combined state wins over them.
        afterRenderEffect({
            write: () => this._binding.reflectDisabledState(this.command()),
        });

        destroyRef.onDestroy(() => this._binding.dispose());
    }

    // #endregion

    // #region Properties

    /**
     * The event-to-command bindings, for example `{ click: save, revealed: reveal }`.
     *
     * @public
     * @readonly
     */
    public readonly command: ModelSignal<CommandBindings> = model<CommandBindings>(
        {},
        { alias: 'presenterCommand' },
    );

    /**
     * A fixed parameter that overrides whatever the event carries.
     *
     * @public
     * @readonly
     */
    public readonly commandParameter: InputSignal<unknown> = input<unknown>(undefined, {
        alias: 'presenterCommandParameter',
    });

    /**
     * Derives the command parameter from the event.
     *
     * @public
     * @readonly
     */
    public readonly commandParameterFromEvent: InputSignal<
        ((event: unknown) => unknown) | undefined
    > = input<((event: unknown) => unknown) | undefined>(undefined, {
        alias: 'presenterCommandParameterFromEvent',
    });

    /**
     * Whether the default browser behavior of the event is prevented.
     *
     * @public
     * @readonly
     */
    public readonly preventDefault: InputSignal<boolean> = input(true, {
        alias: 'presenterCommandPreventDefault',
    });

    /**
     * Whether the event stops propagating.
     *
     * @public
     * @readonly
     */
    public readonly stopPropagation: InputSignal<boolean> = input(true, {
        alias: 'presenterCommandStopPropagation',
    });

    /**
     * The element's own `[disabled]` binding; the host is disabled while it is set or the `click` command cannot execute.
     *
     * @public
     * @readonly
     */
    public readonly disabled: InputSignal<boolean | null | undefined> = input<
        boolean | null | undefined
    >(undefined);

    // #endregion
}
