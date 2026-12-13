// #region Imports

import type { CommandBindings, ICommandBindingOptions } from '@pixel-brewery/presenter-browser';
import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { h, render, type ComponentChild } from 'preact';
import { act } from 'preact/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { command } from './command.js';
import { useCommand } from './useCommand.js';

// #endregion

let container: HTMLElement;

function SaveButton(props: {
    readonly bindings: CommandBindings;
    readonly options?: ICommandBindingOptions;
}): ComponentChild {
    return h('button', { ref: useCommand(props.bindings, props.options) }, 'Save');
}

function renderButton(
    bindings: CommandBindings,
    options?: ICommandBindingOptions,
): HTMLButtonElement {
    render(h(SaveButton, options === undefined ? { bindings } : { bindings, options }), container);

    const button = container.querySelector('button');

    if (button === null) {
        throw new Error('SaveButton did not render a button.');
    }

    return button;
}

describe('useCommand', () => {
    beforeEach(() => {
        container = document.createElement('div');
        document.body.append(container);
    });

    afterEach(() => {
        render(null, container);
        container.remove();
    });

    it('executes the bound command with the fixed parameter before any event-derived one', () => {
        // Arrange
        const received: Array<unknown> = [];
        const save = command<unknown>((parameter) => received.push(parameter));
        const button = renderButton(
            { click: save },
            { parameter: 'order-1', parameterFromEvent: () => 'from-event' },
        );

        // Act
        button.click();

        // Assert
        expect(received).toEqual(['order-1']);
    });

    it('derives the parameter from the event when no fixed parameter is set', () => {
        // Arrange
        const received: Array<unknown> = [];
        const save = command<unknown>((parameter) => received.push(parameter));
        const button = renderButton(
            { click: save },
            { parameterFromEvent: (event) => (event as Event).type },
        );

        // Act
        button.click();

        // Assert
        expect(received).toEqual(['click']);
    });

    it('prevents the default action and stops propagation unless disabled through the options', () => {
        // Arrange
        const bubbled = vi.fn();
        container.addEventListener('click', bubbled);
        const button = renderButton(
            { click: command<unknown>(() => undefined) },
            { preventDefault: false, stopPropagation: false },
        );
        const event = new MouseEvent('click', { bubbles: true, cancelable: true });

        // Act
        button.dispatchEvent(event);

        // Assert
        expect(event.defaultPrevented).toBe(false);
        expect(bubbled).toHaveBeenCalledTimes(1);
    });

    it('disables the host while the click command cannot execute', async () => {
        // Arrange
        const canSave = preactReactivity.signal(true);
        const button = renderButton({
            click: command<unknown>(() => undefined, canSave.asReadonly()),
        });
        const initiallyDisabled = button.disabled;

        // Act
        await act(() => canSave.set(false));
        const disabledWhileClosed = button.disabled;
        await act(() => canSave.set(true));

        // Assert
        expect(initiallyDisabled).toBe(false);
        expect(disabledWhileClosed).toBe(true);
        expect(button.disabled).toBe(false);
    });

    it('combines the disabled option with the command gate', () => {
        // Arrange
        const save = command<unknown>(() => undefined);
        renderButton({ click: save }, { disabled: true });

        // Act
        const button = renderButton({ click: save }, { disabled: false });

        // Assert
        expect(button.disabled).toBe(false);
    });

    it('replaces the listeners and the reflected gate when the bindings change', async () => {
        // Arrange
        const executed: Array<string> = [];
        const canPublish = preactReactivity.signal(true);
        const save = command<unknown>(() => executed.push('save'));
        const publish = command<unknown>(() => executed.push('publish'), canPublish.asReadonly());
        renderButton({ click: save });
        const button = renderButton({ click: publish });

        // Act
        button.click();
        await act(() => canPublish.set(false));

        // Assert
        expect(executed).toEqual(['publish']);
        expect(button.disabled).toBe(true);
    });

    it('keeps the listeners when an equal binding map is rendered again', () => {
        // Arrange
        const save = command<unknown>(() => undefined);
        const button = renderButton({ click: save });
        const removeListener = vi.spyOn(button, 'removeEventListener');

        // Act
        renderButton({ click: save });

        // Assert
        expect(removeListener).not.toHaveBeenCalled();
    });

    it('removes its listeners and stops reflecting the gate after unmount', () => {
        // Arrange
        const executed = vi.fn();
        const canSave = preactReactivity.signal(true);
        const button = renderButton({ click: command<unknown>(executed, canSave.asReadonly()) });

        // Act
        render(null, container);
        button.click();
        canSave.set(false);

        // Assert
        expect(executed).not.toHaveBeenCalled();
        expect(button.disabled).toBe(false);
    });

    it('rejects modifier event names with a useCommand error', () => {
        // Act
        const renderModifier = (): unknown =>
            renderButton({ 'keydown.enter': command<unknown>(() => undefined) });

        // Assert
        expect(renderModifier).toThrow(/^useCommand: modifier events are not supported/);
    });
});
