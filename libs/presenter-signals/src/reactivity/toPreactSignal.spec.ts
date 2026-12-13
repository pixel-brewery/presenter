// #region Imports

import { effect } from '@preact/signals-core';
import { describe, expect, it, vi } from 'vitest';
import { preactReactivity } from './preactReactivity.js';
import { toPreactSignal } from './toPreactSignal.js';

// #endregion

describe('toPreactSignal', () => {
    it('returns the Preact signal behind a writable signal', () => {
        // Arrange
        const value = preactReactivity.signal(1);

        // Act
        const source = toPreactSignal(value);
        value.set(2);

        // Assert
        expect(source.value).toBe(2);
    });

    it('shares one Preact signal between a writable signal and its read-only view', () => {
        // Arrange
        const value = preactReactivity.signal(1);

        // Act
        const result = toPreactSignal(value.asReadonly());

        // Assert
        expect(result).toBe(toPreactSignal(value));
    });

    it('returns a computed Preact signal that Preact effects track', () => {
        // Arrange
        const value = preactReactivity.signal(1);
        const doubled = toPreactSignal(preactReactivity.computed(() => value() * 2));
        const observed = vi.fn();
        const dispose = effect(() => observed(doubled.value));

        // Act
        value.set(3);
        dispose();

        // Assert
        expect(observed.mock.calls).toEqual([[2], [6]]);
    });

    it('rejects a signal that preactReactivity did not create', () => {
        // Arrange
        const foreign = (() => 1) as unknown as Parameters<typeof toPreactSignal>[0];

        // Act
        const result = (): unknown => toPreactSignal(foreign);

        // Assert
        expect(result).toThrow('toPreactSignal: the signal was not created by preactReactivity.');
    });
});
