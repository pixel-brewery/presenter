// #region Imports

import type { Command } from '@pixel-brewery/presenter-core';
import { beforeEach, describe, expect, it } from 'vitest';
import { CommandBinding } from './CommandBinding.js';
import type { ICommandBindingOptions } from './interfaces/ICommandBindingOptions.js';

// #endregion

/** A command gate the spec flips by hand, standing in for an adapter's reactive signal. */
interface IGate {
    open: boolean;
}

/**
 * Creates a plain {@link Command} whose gate is read on every call, so the binding observes the same
 * contract an adapter's reactive command offers.
 */
function createCommand(
    execute: (parameter: unknown) => void,
    gate: IGate = { open: true },
): Command<unknown> {
    return {
        canExecute: (): boolean => gate.open,
        execute: (parameter: unknown): void => {
            if (gate.open) {
                execute(parameter);
            }
        },
    };
}

describe('CommandBinding', () => {
    let element: HTMLButtonElement;
    let executions: Array<unknown>;
    let save: Command<unknown>;
    let options: ICommandBindingOptions;
    let binding: CommandBinding;

    beforeEach(() => {
        element = document.createElement('button');
        executions = [];
        save = createCommand((parameter) => executions.push(parameter));
        options = {};
        binding = new CommandBinding(element, () => options);
    });

    describe('events', () => {
        it('runs the command bound to the raised event', () => {
            // Arrange
            binding.update({ click: save });

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toHaveLength(1);
        });

        it('hands a plain event itself as the command parameter', () => {
            // Arrange
            binding.update({ click: save });
            const event = new Event('click');

            // Act
            element.dispatchEvent(event);

            // Assert
            expect(executions).toEqual([event]);
        });

        it('hands a custom event its detail as the command parameter', () => {
            // Arrange
            binding.update({ revealed: save });

            // Act
            element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

            // Assert
            expect(executions).toEqual(['row-7']);
        });

        it('leaves a command that cannot execute alone', () => {
            // Arrange
            binding.update({
                click: createCommand((parameter) => executions.push(parameter), { open: false }),
            });

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toEqual([]);
        });

        it('reads the gate of the command when the event is raised', () => {
            // Arrange
            const gate: IGate = { open: false };
            binding.update({
                click: createCommand((parameter) => executions.push(parameter), gate),
            });
            element.dispatchEvent(new Event('click'));
            gate.open = true;

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toHaveLength(1);
        });

        it('runs only the matching command when a control binds several events', () => {
            // Arrange
            binding.update({ click: createCommand(() => executions.push('click')), closed: save });

            // Act
            element.dispatchEvent(new CustomEvent('closed', { detail: 'confirmed' }));

            // Assert
            expect(executions).toEqual(['confirmed']);
        });

        it('detaches the listeners of a replaced binding', () => {
            // Arrange
            binding.update({ click: save });
            binding.update({ revealed: save });

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toEqual([]);
        });

        it('attaches the listeners of a replacing binding', () => {
            // Arrange
            binding.update({ click: save });
            binding.update({ revealed: save });

            // Act
            element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

            // Assert
            expect(executions).toEqual(['row-7']);
            expect(binding.bindings).toEqual({ revealed: save });
        });

        it('removes the DOM listener when it is disposed', () => {
            // Arrange
            binding.update({ click: save });
            binding.dispose();

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toEqual([]);
            expect(binding.bindings).toEqual({});
        });
    });

    describe('parameter', () => {
        it('prefers the fixed parameter over what the event carries', () => {
            // Arrange
            binding.update({ revealed: save });
            options = { parameter: 'fixed' };

            // Act
            element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

            // Assert
            expect(executions).toEqual(['fixed']);
        });

        it('derives the parameter through the supplied mapper', () => {
            // Arrange
            binding.update({ revealed: save });
            options = {
                parameterFromEvent: (event: unknown) =>
                    (event as CustomEvent<string>).detail.toUpperCase(),
            };

            // Act
            element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

            // Assert
            expect(executions).toEqual(['ROW-7']);
        });

        it('prefers the fixed parameter over the supplied mapper', () => {
            // Arrange
            binding.update({ revealed: save });
            options = { parameter: 'fixed', parameterFromEvent: () => 'mapped' };

            // Act
            element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

            // Assert
            expect(executions).toEqual(['fixed']);
        });

        it('falls through to the event when the fixed parameter is null', () => {
            // Arrange
            binding.update({ revealed: save });
            options = { parameter: null };

            // Act
            element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

            // Assert
            expect(executions).toEqual(['row-7']);
        });

        it('reads the current options for every event', () => {
            // Arrange
            binding.update({ click: save });
            options = { parameter: 'first' };
            element.dispatchEvent(new Event('click'));
            options = { parameter: 'second' };

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toEqual(['first', 'second']);
        });
    });

    describe('default action and propagation', () => {
        it('prevents the default action and stops propagation by default', () => {
            // Arrange
            const parent = document.createElement('div');
            const bubbled: Array<Event> = [];
            parent.append(element);
            parent.addEventListener('click', (event) => bubbled.push(event));
            binding.update({ click: save });
            const event = new Event('click', { bubbles: true, cancelable: true });

            // Act
            element.dispatchEvent(event);

            // Assert
            expect(event.defaultPrevented).toBe(true);
            expect(bubbled).toEqual([]);
        });

        it('prevents the default action even when the command cannot execute', () => {
            // Arrange
            binding.update({ click: createCommand(() => undefined, { open: false }) });
            const event = new Event('click', { cancelable: true });

            // Act
            element.dispatchEvent(event);

            // Assert
            expect(event.defaultPrevented).toBe(true);
        });

        it('keeps the default action when preventing it is disabled', () => {
            // Arrange
            binding.update({ click: save });
            options = { preventDefault: false };
            const event = new Event('click', { cancelable: true });

            // Act
            element.dispatchEvent(event);

            // Assert
            expect(event.defaultPrevented).toBe(false);
            expect(executions).toEqual([event]);
        });

        it('lets the event propagate when stopping it is disabled', () => {
            // Arrange
            const parent = document.createElement('div');
            const bubbled: Array<Event> = [];
            parent.append(element);
            parent.addEventListener('click', (event) => bubbled.push(event));
            binding.update({ click: save });
            options = { stopPropagation: false };
            const event = new Event('click', { bubbles: true });

            // Act
            element.dispatchEvent(event);

            // Assert
            expect(bubbled).toEqual([event]);
        });
    });

    describe('validation', () => {
        it('rejects a modifier event it could never receive', () => {
            // Arrange
            const bindings = { 'keydown.enter': save };

            // Act
            const bindModifierEvent = (): void => binding.update(bindings);

            // Assert
            expect(bindModifierEvent).toThrowError(
                'CommandBinding: modifier events are not supported ("keydown.enter"); bind a plain DOM or custom event.',
            );
        });

        it('prefixes a validation error with the configured error source', () => {
            // Arrange
            const named = new CommandBinding(element, () => options, 'presenterCommand');

            // Act
            const bindModifierEvent = (): void => named.update({ 'keydown.enter': save });

            // Assert
            expect(bindModifierEvent).toThrowError(
                /^presenterCommand: modifier events are not supported/,
            );
        });

        it('keeps the previous listeners when a binding is rejected', () => {
            // Arrange
            binding.update({ click: save });
            const bindModifierEvent = (): void => binding.update({ 'keydown.enter': save });
            expect(bindModifierEvent).toThrowError(/modifier events are not supported/);

            // Act
            element.dispatchEvent(new Event('click'));

            // Assert
            expect(executions).toHaveLength(1);
            expect(binding.bindings).toEqual({ click: save });
        });
    });

    describe('disabled state', () => {
        it('disables the host while its click command cannot execute and enables it again once it can', () => {
            // Arrange
            const available: IGate = { open: false };
            binding.update({ click: createCommand(() => undefined, available) });

            // Act
            binding.reflectDisabledState();
            const whileUnavailable = element.disabled;
            available.open = true;
            binding.reflectDisabledState();

            // Assert
            expect(whileUnavailable).toBe(true);
            expect(element.disabled).toBe(false);
        });

        it('keeps the host disabled by its own binding even when the command can execute', () => {
            // Arrange
            binding.update({ click: save });
            options = { disabled: true };

            // Act
            binding.reflectDisabledState();

            // Assert
            expect(element.disabled).toBe(true);
        });

        it('leaves the host enabled for bindings without a click command', () => {
            // Arrange
            binding.update({ revealed: createCommand(() => undefined, { open: false }) });

            // Act
            binding.reflectDisabledState();

            // Assert
            expect(element.disabled).toBe(false);
        });

        it('leaves a host without a disabled property untouched', () => {
            // Arrange
            const host = document.createElement('div');
            const hostBinding = new CommandBinding(host, () => options);
            hostBinding.update({ click: createCommand(() => undefined, { open: false }) });

            // Act
            hostBinding.reflectDisabledState();

            // Assert
            expect('disabled' in host).toBe(false);
            expect(host.hasAttribute('disabled')).toBe(false);
        });

        it('reflects explicitly passed bindings instead of the attached ones', () => {
            // Arrange
            binding.update({ click: save });

            // Act
            binding.reflectDisabledState({
                click: createCommand(() => undefined, { open: false }),
            });

            // Assert
            expect(element.disabled).toBe(true);
        });
    });
});
