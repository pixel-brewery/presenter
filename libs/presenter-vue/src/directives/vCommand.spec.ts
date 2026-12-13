// #region Imports

import type { ICommandBindingOptions } from '@pixel-brewery/presenter-browser';
import type { Command } from '@pixel-brewery/presenter-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    createApp,
    defineComponent,
    h,
    nextTick,
    shallowRef,
    withDirectives,
    type App,
    type ShallowRef,
    type VNode,
} from 'vue';
import { command } from '../commands/command.js';
import { vueReactivity } from '../reactivity/vueReactivity.js';
import { commandOptions } from './commandOptions.js';
import type { CommandDirectiveValue } from './CommandDirectiveValue.js';
import { vCommand } from './vCommand.js';

// #endregion

describe('vCommand', () => {
    let app: App | undefined;
    let errors: Array<unknown>;

    /**
     * Mounts a component whose render function produces the given vnode and returns the host.
     */
    function mount(render: () => VNode | null): HTMLElement {
        const host = document.createElement('div');

        document.body.append(host);
        errors = [];
        app = createApp(defineComponent({ setup: () => render }));
        app.config.errorHandler = (error): void => {
            errors.push(error);
        };
        app.mount(host);

        return host;
    }

    /**
     * Renders a button bound with `v-command`.
     */
    function button(value: CommandDirectiveValue, props: Record<string, unknown> = {}): VNode {
        return withDirectives(h('button', { type: 'button', ...props }), [[vCommand, value]]);
    }

    afterEach(() => {
        app?.unmount();
        app = undefined;
        document.body.replaceChildren();
    });

    describe('parameters', () => {
        it('passes the event itself to the command of a plain map', () => {
            const execute = vi.fn();
            const host = mount(() => button({ click: command<unknown>(execute) }));
            const event = new MouseEvent('click', { bubbles: true, cancelable: true });

            host.querySelector('button')?.dispatchEvent(event);

            expect(execute).toHaveBeenCalledWith(event);
        });

        it('resolves the parameter option first, then parameterFromEvent, then the custom event detail', async () => {
            const execute = vi.fn();
            const options: ShallowRef<ICommandBindingOptions> = shallowRef<ICommandBindingOptions>({
                parameter: 'fixed',
                parameterFromEvent: () => 'mapped',
            });
            const host = mount(() =>
                button(commandOptions({ revealed: command<unknown>(execute) }, options.value)),
            );
            const element = host.querySelector('button') as HTMLButtonElement;
            const reveal = (): boolean =>
                element.dispatchEvent(new CustomEvent('revealed', { detail: 'detail' }));

            reveal();
            options.value = { parameter: null, parameterFromEvent: () => 'mapped' };
            await nextTick();
            reveal();
            options.value = {};
            await nextTick();
            reveal();

            expect(execute.mock.calls).toEqual([['fixed'], ['mapped'], ['detail']]);
        });
    });

    describe('event handling', () => {
        it('prevents the default action and stops propagation by default', () => {
            const parentClick = vi.fn();
            const host = mount(() =>
                h('div', { onClick: parentClick }, [
                    button({ click: command<unknown>(() => undefined) }),
                ]),
            );
            const event = new MouseEvent('click', { bubbles: true, cancelable: true });

            host.querySelector('button')?.dispatchEvent(event);

            expect(event.defaultPrevented).toBe(true);
            expect(parentClick).not.toHaveBeenCalled();
        });

        it('lets the event through when preventDefault and stopPropagation are disabled', () => {
            const parentClick = vi.fn();
            const host = mount(() =>
                h('div', { onClick: parentClick }, [
                    button(
                        commandOptions(
                            { click: command<unknown>(() => undefined) },
                            { preventDefault: false, stopPropagation: false },
                        ),
                    ),
                ]),
            );
            const event = new MouseEvent('click', { bubbles: true, cancelable: true });

            host.querySelector('button')?.dispatchEvent(event);

            expect(event.defaultPrevented).toBe(false);
            expect(parentClick).toHaveBeenCalledTimes(1);
        });
    });

    describe('disabled state', () => {
        it('follows the click command gate reactively', async () => {
            const canSave = vueReactivity.signal(true);
            const host = mount(() => button({ click: command<unknown>(() => undefined, canSave) }));
            const element = host.querySelector('button') as HTMLButtonElement;

            expect(element.disabled).toBe(false);

            canSave.set(false);
            await nextTick();

            expect(element.disabled).toBe(true);

            canSave.set(true);
            await nextTick();

            expect(element.disabled).toBe(false);
        });

        it('combines the gate with the disabled option and the host disabled binding', async () => {
            const save = command<unknown>(() => undefined);
            const disabledOption = shallowRef(true);
            const hostDisabled = shallowRef(false);
            const host = mount(() =>
                h('div', [
                    button(commandOptions({ click: save }, { disabled: disabledOption.value })),
                    button({ click: save }, { disabled: hostDisabled.value }),
                ]),
            );
            const [withOption, withHostBinding] = Array.from(host.querySelectorAll('button'));

            expect(withOption?.disabled).toBe(true);
            expect(withHostBinding?.disabled).toBe(false);

            disabledOption.value = false;
            hostDisabled.value = true;
            await nextTick();

            expect(withOption?.disabled).toBe(false);
            expect(withHostBinding?.disabled).toBe(true);
        });

        it('keeps the host disabled while the gate is closed even when its own binding turns false', async () => {
            const canSave = vueReactivity.signal(false);
            const hostDisabled = shallowRef(true);
            const host = mount(() =>
                button(
                    { click: command<unknown>(() => undefined, canSave) },
                    { disabled: hostDisabled.value },
                ),
            );
            const element = host.querySelector('button') as HTMLButtonElement;

            hostDisabled.value = false;
            await nextTick();

            expect(element.disabled).toBe(true);
        });
    });

    describe('binding updates', () => {
        it('swaps the bound command and follows the new gate', async () => {
            const first = vi.fn();
            const second = vi.fn();
            const secondGate = vueReactivity.signal(true);
            const bound: ShallowRef<Command<unknown>> = shallowRef(command<unknown>(first));
            const host = mount(() => button({ click: bound.value }));
            const element = host.querySelector('button') as HTMLButtonElement;

            bound.value = command<unknown>(second, secondGate);
            await nextTick();
            element.click();

            expect(first).not.toHaveBeenCalled();
            expect(second).toHaveBeenCalledTimes(1);

            secondGate.set(false);
            await nextTick();

            expect(element.disabled).toBe(true);
        });

        it('keeps a single listener when a re-render passes an equal map', async () => {
            const execute = vi.fn();
            const save = command<unknown>(execute);
            const label = shallowRef('Save');
            const host = mount(() =>
                withDirectives(h('button', { type: 'button' }, label.value), [
                    [vCommand, { click: save }],
                ]),
            );

            label.value = 'Save again';
            await nextTick();
            host.querySelector('button')?.click();

            expect(execute).toHaveBeenCalledTimes(1);
        });
    });

    describe('cleanup', () => {
        it('removes its listeners and stops following the gate when the element unmounts', async () => {
            const execute = vi.fn();
            const canSave = vueReactivity.signal(true);
            const visible = shallowRef(true);
            const host = mount(() =>
                visible.value ? button({ click: command<unknown>(execute, canSave) }) : null,
            );
            const element = host.querySelector('button') as HTMLButtonElement;

            visible.value = false;
            await nextTick();
            canSave.set(false);
            await nextTick();
            canSave.set(true);
            element.click();

            expect(execute).not.toHaveBeenCalled();
            expect(element.disabled).toBe(false);
        });
    });

    describe('validation', () => {
        it('rejects modifier event syntax with a vCommand error', () => {
            mount(() => button({ 'keydown.enter': command<unknown>(() => undefined) }));

            expect(errors).toHaveLength(1);
            expect((errors[0] as Error).message).toMatch(
                /^vCommand: modifier events are not supported \("keydown\.enter"\)/,
            );
        });

        it('rejects a binding that is not a command', () => {
            mount(() => button({ click: (() => undefined) as unknown as Command<unknown> }));

            expect((errors[0] as Error).message).toBe(
                'vCommand: the binding for "click" is not a command.',
            );
        });

        it('rejects a command passed without an event map', () => {
            mount(() =>
                button(command<unknown>(() => undefined) as unknown as CommandDirectiveValue),
            );

            expect((errors[0] as Error).message).toMatch(/^vCommand: bind an event-to-command map/);
        });

        it('rejects Vue directive arguments and modifiers', () => {
            mount(() =>
                withDirectives(h('button'), [
                    [
                        vCommand,
                        { click: command<unknown>(() => undefined) },
                        'click',
                        { prevent: true },
                    ],
                ]),
            );

            expect((errors[0] as Error).message).toMatch(
                /^vCommand: directive arguments and modifiers are not supported/,
            );
        });
    });
});
