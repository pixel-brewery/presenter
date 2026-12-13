// #region Imports

import {
    computed,
    effect,
    isSignal,
    isWritableSignal,
    signal,
    type Signal,
    type WritableSignal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createTrackableSignal,
    type ReadonlySignal,
    type WritableSignal as PortableWritableSignal,
} from '@pixel-brewery/presenter-core';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { command } from '../commands/command.js';
import { angularReactivity } from './angularReactivity.js';

// #endregion

describe('angularReactivity', () => {
    it('creates native Angular writable signals', () => {
        // Arrange
        const state = angularReactivity.signal(1);

        // Act
        state.set(2);
        state.update((value) => value + 1);

        // Assert
        expect(isWritableSignal(state)).toBe(true);
        expect(state()).toBe(3);
        expect(isSignal(state.asReadonly())).toBe(true);
    });

    it('creates native Angular computed signals that track presenter state', () => {
        // Arrange
        const state = angularReactivity.signal(2);
        const doubled = angularReactivity.computed(() => state() * 2);
        const quadrupled = computed(() => doubled() * 2);

        // Act
        state.set(3);

        // Assert
        expect(isSignal(doubled)).toBe(true);
        expect(quadrupled()).toBe(12);
    });

    it('recognizes writable signals created by Angular directly', () => {
        // Arrange
        const native = signal('value');

        // Act
        const recognized = angularReactivity.isWritableSignal(native);
        const rejected = angularReactivity.isWritableSignal('value');

        // Assert
        expect(recognized).toBe(true);
        expect(rejected).toBe(false);
    });

    it('lets Angular effects observe command gates created on the portable core', () => {
        // Arrange
        const gate = signal(true);
        const save = command<void>(() => undefined, gate);
        const observed: Array<boolean> = [];

        TestBed.runInInjectionContext(() => effect(() => observed.push(save.canExecute())));
        TestBed.tick();

        // Act
        gate.set(false);
        TestBed.tick();

        // Assert
        expect(observed).toEqual([true, false]);
    });

    it('keeps the identity of an Angular signal tracked by the portable trackable signal', () => {
        // Arrange
        const native = signal(1);

        // Act
        const trackable = createTrackableSignal(angularReactivity, native);
        native.set(2);
        trackable.undo();

        // Assert
        expect(trackable.value).toBe(native);
        expect(native()).toBe(1);
    });

    it('maps the portable signal aliases to Angular signal types', () => {
        // Arrange
        const state = angularReactivity.signal(1);

        // Act
        const readonly = state.asReadonly();

        // Assert
        expectTypeOf<ReadonlySignal<number>>().toEqualTypeOf<Signal<number>>();
        expectTypeOf<PortableWritableSignal<number>>().toEqualTypeOf<WritableSignal<number>>();
        expectTypeOf(readonly).toEqualTypeOf<Signal<number>>();
    });
});
