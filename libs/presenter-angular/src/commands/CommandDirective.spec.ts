// #region Imports

import { ElementRef, signal, type WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { command, type Command, CommandDirective } from '../index.js';

// #endregion

describe('CommandDirective', () => {
    let element: HTMLElement;
    let executions: Array<unknown>;
    let save: Command<unknown>;
    let bindings: WritableSignal<Readonly<Record<string, Command<unknown>>>>;
    let commandParameter: WritableSignal<unknown>;
    let commandParameterFromEvent: WritableSignal<((event: unknown) => unknown) | undefined>;
    let disabled: WritableSignal<boolean | null | undefined>;

    beforeEach(() => {
        element = document.createElement('button');
        executions = [];
        save = command<unknown>((parameter) => executions.push(parameter));
        bindings = signal<Readonly<Record<string, Command<unknown>>>>({});
        commandParameter = signal<unknown>(undefined);
        commandParameterFromEvent = signal<((event: unknown) => unknown) | undefined>(undefined);
        disabled = signal<boolean | null | undefined>(undefined);

        TestBed.configureTestingModule({
            providers: [
                CommandDirective,
                { provide: ElementRef, useValue: new ElementRef(element) },
            ],
        });

        // The just-in-time compiler never sees an `input()` initialiser, so the spec owns the signals.
        const directive = TestBed.inject(CommandDirective);
        Object.defineProperty(directive, 'command', { value: bindings });
        Object.defineProperty(directive, 'commandParameter', { value: commandParameter });
        Object.defineProperty(directive, 'commandParameterFromEvent', {
            value: commandParameterFromEvent,
        });
        Object.defineProperty(directive, 'preventDefault', { value: signal(true) });
        Object.defineProperty(directive, 'stopPropagation', { value: signal(true) });
        Object.defineProperty(directive, 'disabled', { value: disabled });
        TestBed.tick();
    });

    it('runs the command bound to the raised event', () => {
        // Arrange
        bindings.set({ click: save });
        TestBed.tick();

        // Act
        element.dispatchEvent(new Event('click'));

        // Assert
        expect(executions).toHaveLength(1);
    });

    it('hands a custom event its detail as the command parameter', () => {
        // Arrange
        bindings.set({ revealed: save });
        TestBed.tick();

        // Act
        element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

        // Assert
        expect(executions).toEqual(['row-7']);
    });

    it('prefers the fixed parameter over what the event carries', () => {
        // Arrange
        bindings.set({ revealed: save });
        commandParameter.set('fixed');
        TestBed.tick();

        // Act
        element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

        // Assert
        expect(executions).toEqual(['fixed']);
    });

    it('derives the parameter through the supplied mapper', () => {
        // Arrange
        bindings.set({ revealed: save });
        commandParameterFromEvent.set((event: unknown) =>
            (event as CustomEvent<string>).detail.toUpperCase(),
        );
        TestBed.tick();

        // Act
        element.dispatchEvent(new CustomEvent('revealed', { detail: 'row-7' }));

        // Assert
        expect(executions).toEqual(['ROW-7']);
    });

    it('leaves a command that cannot execute alone', () => {
        // Arrange
        bindings.set({
            click: command<unknown>((parameter) => executions.push(parameter), signal(false)),
        });
        TestBed.tick();

        // Act
        element.dispatchEvent(new Event('click'));

        // Assert
        expect(executions).toEqual([]);
    });

    it('detaches the listeners of a replaced binding', () => {
        // Arrange
        bindings.set({ click: save });
        TestBed.tick();
        bindings.set({ revealed: save });
        TestBed.tick();

        // Act
        element.dispatchEvent(new Event('click'));

        // Assert
        expect(executions).toEqual([]);
    });

    it('runs only the matching command when a control binds several events', () => {
        // Arrange
        bindings.set({ click: command(() => executions.push('click')), closed: save });
        TestBed.tick();

        // Act
        element.dispatchEvent(new CustomEvent('closed', { detail: 'confirmed' }));

        // Assert
        expect(executions).toEqual(['confirmed']);
    });

    it('removes the DOM listener when its Angular scope is destroyed', () => {
        // Arrange
        bindings.set({ click: save });
        TestBed.tick();
        TestBed.resetTestingModule();

        // Act
        element.dispatchEvent(new Event('click'));

        // Assert
        expect(executions).toEqual([]);
    });

    it('rejects a modifier event it could never receive', () => {
        // Arrange
        bindings.set({ 'keydown.enter': save });

        // Act
        const bindModifierEvent = (): void => TestBed.tick();

        // Assert
        expect(bindModifierEvent).toThrowError(/modifier events are not supported/);
    });

    it('disables the host while its click command cannot execute and enables it again once it can', () => {
        // Arrange
        const available = signal(false);
        bindings.set({ click: command(() => undefined, available) });

        // Act
        TestBed.tick();
        const whileUnavailable = (element as HTMLButtonElement).disabled;
        available.set(true);
        TestBed.tick();

        // Assert
        expect(whileUnavailable).toBe(true);
        expect((element as HTMLButtonElement).disabled).toBe(false);
    });

    it('keeps the host disabled by its own binding even when the command can execute', () => {
        // Arrange
        bindings.set({ click: save });
        disabled.set(true);

        // Act
        TestBed.tick();

        // Assert
        expect((element as HTMLButtonElement).disabled).toBe(true);
    });

    it('leaves the host enabled for bindings without a click command', () => {
        // Arrange
        bindings.set({
            revealed: command(() => undefined, signal(false)),
        });

        // Act
        TestBed.tick();

        // Assert
        expect((element as HTMLButtonElement).disabled).toBe(false);
    });
});
