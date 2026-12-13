// #region Imports

import { flushSync, mount, unmount } from 'svelte';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';
import CommandAttachmentButton from './CommandAttachmentButton.svelte';
import { command } from './command.js';
import { commandAttachment } from './commandAttachment.js';

// #endregion

function attach(
    element: HTMLElement,
    attachment: ReturnType<typeof commandAttachment>,
): () => void {
    const cleanup = attachment(element);

    if (typeof cleanup !== 'function') {
        throw new Error('The attachment returned no cleanup.');
    }

    return cleanup;
}

describe('commandAttachment', () => {
    it('executes with the explicit parameter before the event mapper and the custom event detail', () => {
        const explicit = vi.fn();
        const detail = vi.fn();
        const button = document.createElement('button');
        const cleanupExplicit = attach(
            button,
            commandAttachment(
                { click: command(explicit) },
                { parameter: 'order', parameterFromEvent: () => 'mapped' },
            ),
        );
        const cleanupDetail = attach(button, commandAttachment({ revealed: command(detail) }));

        button.click();
        button.dispatchEvent(new CustomEvent('revealed', { detail: 'item' }));

        expect(explicit).toHaveBeenCalledExactlyOnceWith('order');
        expect(detail).toHaveBeenCalledExactlyOnceWith('item');
        cleanupExplicit();
        cleanupDetail();
    });

    it('disables the host while the click command cannot execute', () => {
        const allowed = svelteReactivity.signal(true);
        const button = document.createElement('button');
        const cleanup = attach(button, commandAttachment({ click: command(vi.fn(), allowed) }));

        allowed.set(false);
        const disabled = button.disabled;
        allowed.set(true);

        expect(disabled).toBe(true);
        expect(button.disabled).toBe(false);
        cleanup();
    });

    it('removes the listeners and stops reflecting the gate on cleanup', () => {
        const execute = vi.fn();
        const allowed = svelteReactivity.signal(true);
        const button = document.createElement('button');
        const cleanup = attach(button, commandAttachment({ click: command(execute, allowed) }));

        cleanup();
        button.click();
        allowed.set(false);

        expect(execute).not.toHaveBeenCalled();
        expect(button.disabled).toBe(false);
    });

    it('rejects modifier events when it attaches', () => {
        const attachment = commandAttachment({ 'keydown.enter': command(vi.fn()) });

        expect(() => attachment(document.createElement('button'))).toThrow(
            'command: modifier events are not supported ("keydown.enter")',
        );
    });

    describe('in a component', () => {
        it('follows canExecute without re-attaching', () => {
            const allowed = svelteReactivity.signal(true);
            const target = document.createElement('div');
            const addEventListener = vi.spyOn(HTMLButtonElement.prototype, 'addEventListener');
            const component = mount(CommandAttachmentButton, {
                target,
                props: { bindings: { click: command(vi.fn(), allowed) }, disabled: () => false },
            });

            flushSync();
            const button = target.querySelector('button') as HTMLButtonElement;
            const attachedListeners = addEventListener.mock.calls.length;
            allowed.set(false);
            flushSync();

            expect(button.disabled).toBe(true);
            expect(addEventListener.mock.calls.length).toBe(attachedListeners);

            void unmount(component);
            addEventListener.mockRestore();
        });

        it('re-attaches with the new options when state read in the expression changes', () => {
            const disabled = svelteReactivity.signal(false);
            const execute = vi.fn();
            const target = document.createElement('div');
            const component = mount(CommandAttachmentButton, {
                target,
                props: { bindings: { click: command(execute) }, parameter: 'order', disabled },
            });

            flushSync();
            const button = target.querySelector('button') as HTMLButtonElement;
            disabled.set(true);
            flushSync();
            const disabledByOption = button.disabled;
            disabled.set(false);
            flushSync();
            button.click();

            expect(disabledByOption).toBe(true);
            expect(execute).toHaveBeenCalledExactlyOnceWith('order');

            void unmount(component);
        });

        it('releases the binding on unmount', () => {
            const execute = vi.fn();
            const target = document.createElement('div');
            const component = mount(CommandAttachmentButton, {
                target,
                props: { bindings: { click: command(execute) }, disabled: () => false },
            });

            flushSync();
            const button = target.querySelector('button') as HTMLButtonElement;
            void unmount(component);
            button.click();

            expect(execute).not.toHaveBeenCalled();
        });
    });
});
