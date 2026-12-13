// #region Imports

import { effect } from '@preact/signals-core';
import { describe, expect, it, vi } from 'vitest';
import { preactReactivity } from './preactReactivity.js';

// #endregion

describe('preactReactivity', () => {
    describe('signal', () => {
        it('reads the initial value by calling the signal', () => {
            // Arrange
            const value = preactReactivity.signal(1);

            // Act
            const result = value();

            // Assert
            expect(result).toBe(1);
        });

        it('writes with set and update', () => {
            // Arrange
            const value = preactReactivity.signal(1);

            // Act
            value.set(2);
            value.update((current) => current * 10);

            // Assert
            expect(value()).toBe(20);
        });

        it('notifies Preact effects once per distinct value', () => {
            // Arrange
            const value = preactReactivity.signal('a');
            const observed = vi.fn();
            const dispose = effect(() => observed(value()));

            // Act
            value.set('a');
            value.set('b');
            value.set('b');
            dispose();

            // Assert
            expect(observed.mock.calls).toEqual([['a'], ['b']]);
        });

        it('treats NaN as unchanged, like Object.is', () => {
            // Arrange
            const value = preactReactivity.signal(Number.NaN);
            const observed = vi.fn();
            const dispose = effect(() => observed(value()));

            // Act
            value.set(Number.NaN);
            dispose();

            // Assert
            expect(observed).toHaveBeenCalledTimes(1);
        });

        it('reads the current value inside update without tracking it', () => {
            // Arrange
            const source = preactReactivity.signal(1);
            const target = preactReactivity.signal(0);
            const runs = vi.fn();
            const dispose = effect(() => {
                runs();
                target.update(() => source() + 1);
            });

            // Act
            target.set(5);
            dispose();

            // Assert
            expect(runs).toHaveBeenCalledTimes(1);
            expect(target()).toBe(5);
        });

        it('exposes a read-only view that follows the writable signal', () => {
            // Arrange
            const value = preactReactivity.signal(1);
            const readonly = value.asReadonly();

            // Act
            value.set(3);

            // Assert
            expect(readonly()).toBe(3);
            expect('set' in readonly).toBe(false);
            expect(value.asReadonly()).toBe(readonly);
        });

        it('keeps its methods out of enumeration', () => {
            // Arrange
            const value = preactReactivity.signal(1);

            // Act
            const keys = Object.keys(value);

            // Assert
            expect(keys).toEqual([]);
        });
    });

    describe('computed', () => {
        it('derives lazily and recomputes after a dependency changes', () => {
            // Arrange
            const source = preactReactivity.signal(2);
            const computation = vi.fn(() => source() * 2);
            const doubled = preactReactivity.computed(computation);

            // Act
            const before = computation.mock.calls.length;
            const first = doubled();
            source.set(5);
            const second = doubled();

            // Assert
            expect(before).toBe(0);
            expect([first, second]).toEqual([4, 10]);
            expect(computation).toHaveBeenCalledTimes(2);
        });

        it('is tracked by Preact effects', () => {
            // Arrange
            const source = preactReactivity.signal(1);
            const doubled = preactReactivity.computed(() => source() * 2);
            const observed = vi.fn();
            const dispose = effect(() => observed(doubled()));

            // Act
            source.set(2);
            dispose();

            // Assert
            expect(observed.mock.calls).toEqual([[2], [4]]);
        });
    });

    describe('isWritableSignal', () => {
        it('accepts only writable signals of this reactivity', () => {
            // Arrange
            const writable = preactReactivity.signal(1);
            const candidates: Array<unknown> = [
                writable,
                writable.asReadonly(),
                preactReactivity.computed(() => 1),
                () => 1,
                1,
            ];

            // Act
            const results = candidates.map((candidate) =>
                preactReactivity.isWritableSignal(candidate),
            );

            // Assert
            expect(results).toEqual([true, false, false, false, false]);
        });
    });
});
