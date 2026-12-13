// #region Imports

import { flushSync, mount, unmount } from 'svelte';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';
import CommandActionButton from './CommandActionButton.svelte';
import { command } from './command.js';
import { commandAction } from './commandAction.js';

// #endregion

function createButton(): HTMLButtonElement {
    return document.createElement('button');
}

describe('commandAction', () => {
    describe('parameters', () => {
        it('prefers the explicit parameter over the event mapper', () => {
            const execute = vi.fn();
            const button = createButton();
            const action = commandAction(button, {
                bindings: { click: command(execute) },
                parameter: 'order',
                parameterFromEvent: () => 'mapped',
            });

            button.click();

            expect(execute).toHaveBeenCalledWith('order');
            action.destroy?.();
        });

        it('falls back to the event mapper, then to the custom event detail', () => {
            const mapped = vi.fn();
            const detail = vi.fn();
            const button = createButton();
            const mapping = commandAction(button, {
                bindings: { click: command(mapped) },
                parameterFromEvent: (event) => (event as Event).type,
            });
            const custom = commandAction(button, { bindings: { revealed: command(detail) } });

            button.click();
            button.dispatchEvent(new CustomEvent('revealed', { detail: 42 }));

            expect(mapped).toHaveBeenCalledWith('click');
            expect(detail).toHaveBeenCalledWith(42);
            mapping.destroy?.();
            custom.destroy?.();
        });

        it('prevents the default action and stops propagation unless disabled through the options', () => {
            const button = createButton();
            const action = commandAction(button, { bindings: { submit: command(vi.fn()) } });
            const handled = new Event('submit', { cancelable: true, bubbles: true });
            const stop = vi.spyOn(handled, 'stopPropagation');

            button.dispatchEvent(handled);
            action.update?.({
                bindings: { submit: command(vi.fn()) },
                preventDefault: false,
                stopPropagation: false,
            });
            const passed = new Event('submit', { cancelable: true, bubbles: true });
            const keep = vi.spyOn(passed, 'stopPropagation');
            button.dispatchEvent(passed);

            expect(handled.defaultPrevented).toBe(true);
            expect(stop).toHaveBeenCalled();
            expect(passed.defaultPrevented).toBe(false);
            expect(keep).not.toHaveBeenCalled();
            action.destroy?.();
        });
    });

    describe('disabled state', () => {
        it('follows canExecute of the click command reactively', () => {
            const allowed = svelteReactivity.signal(false);
            const button = createButton();
            const action = commandAction(button, {
                bindings: { click: command(vi.fn(), allowed) },
            });
            const initiallyDisabled = button.disabled;

            allowed.set(true);

            expect(initiallyDisabled).toBe(true);
            expect(button.disabled).toBe(false);
            action.destroy?.();
        });

        it('combines the disabled option with the gate and follows updates', () => {
            const button = createButton();
            const save = command(vi.fn());
            const action = commandAction(button, { bindings: { click: save }, disabled: true });
            const disabledByOption = button.disabled;

            action.update?.({ bindings: { click: save }, disabled: false });

            expect(disabledByOption).toBe(true);
            expect(button.disabled).toBe(false);
            action.destroy?.();
        });
    });

    describe('updates', () => {
        it('swaps the bound commands and reflects the gate of the new click command', () => {
            const first = vi.fn();
            const second = vi.fn();
            const secondAllowed = svelteReactivity.signal(true);
            const button = createButton();
            const action = commandAction(button, { bindings: { click: command(first) } });

            action.update?.({ bindings: { click: command(second, secondAllowed) } });
            button.click();
            secondAllowed.set(false);

            expect(first).not.toHaveBeenCalled();
            expect(second).toHaveBeenCalledTimes(1);
            expect(button.disabled).toBe(true);
            action.destroy?.();
        });

        it('rejects modifier events and keeps the previous bindings', () => {
            const execute = vi.fn();
            const button = createButton();
            const action = commandAction(button, { bindings: { click: command(execute) } });

            expect(() =>
                action.update?.({ bindings: { 'keydown.enter': command(vi.fn()) } }),
            ).toThrow('command: modifier events are not supported ("keydown.enter")');
            button.click();

            expect(execute).toHaveBeenCalledTimes(1);
            action.destroy?.();
        });

        it('rejects modifier events on creation', () => {
            expect(() =>
                commandAction(createButton(), { bindings: { 'click.stop': command(vi.fn()) } }),
            ).toThrow('command: modifier events are not supported');
        });
    });

    describe('cleanup', () => {
        it('removes the listeners and stops reflecting the gate on destroy', () => {
            const execute = vi.fn();
            const allowed = svelteReactivity.signal(true);
            const button = createButton();
            const action = commandAction(button, {
                bindings: { click: command(execute, allowed) },
            });

            action.destroy?.();
            button.click();
            allowed.set(false);

            expect(execute).not.toHaveBeenCalled();
            expect(button.disabled).toBe(false);
        });
    });

    describe('in a component', () => {
        it('executes on click and releases the binding on unmount', () => {
            const execute = vi.fn();
            const allowed = svelteReactivity.signal(true);
            const target = document.createElement('div');
            const component = mount(CommandActionButton, {
                target,
                props: {
                    parameter: { bindings: { click: command(execute, allowed) }, parameter: 7 },
                },
            });

            flushSync();
            const button = target.querySelector('button') as HTMLButtonElement;
            button.click();
            allowed.set(false);
            const disabledWhileMounted = button.disabled;
            void unmount(component);
            allowed.set(true);

            expect(execute).toHaveBeenCalledExactlyOnceWith(7);
            expect(disabledWhileMounted).toBe(true);
            expect(button.disabled).toBe(true);
        });
    });
});
