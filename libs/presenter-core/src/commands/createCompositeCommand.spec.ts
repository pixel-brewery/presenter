// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { testReactivity } from '../reactivity/testReactivity.js';
import type { Command } from './Command.js';
import { createCommand } from './createCommand.js';
import { createCompositeCommand } from './createCompositeCommand.js';

// #endregion

describe('CompositeCommand', () => {
    describe('register', () => {
        it('registers a child command', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);

            // Act
            composite.register(child);

            // Assert
            expect(composite.has(child)).toBe(true);
            expect(composite.count()).toBe(1);
        });

        it.each([null, undefined])('rejects an absent child: %s', (child) => {
            // Arrange
            const composite = createCompositeCommand(testReactivity);

            // Act
            const register = (): void => composite.register(child as unknown as Command);

            // Assert
            expect(register).toThrow('ArgumentNullException');
            expect(composite.count()).toBe(0);
        });

        it('rejects registering the same child twice', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);
            composite.register(child);

            // Act
            const registerAgain = (): void => composite.register(child);

            // Assert
            expect(registerAgain).toThrow('InvalidOperationException');
            expect(composite.count()).toBe(1);
        });

        it('keeps every distinct child', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const first = createCommand<number>(testReactivity, () => undefined);
            const second = createCommand<number>(testReactivity, () => undefined);
            const third = createCommand<number>(testReactivity, () => undefined);
            composite.register(first);
            composite.register(second);

            // Act
            composite.register(third);

            // Assert
            expect(composite.count()).toBe(3);
            expect([first, second, third].every((child) => composite.has(child))).toBe(true);
        });
    });

    describe('unregister', () => {
        it('removes a registered child', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);
            composite.register(child);

            // Act
            composite.unregister(child);

            // Assert
            expect(composite.has(child)).toBe(false);
            expect(composite.count()).toBe(0);
        });

        it.each([null, undefined])('rejects an absent child: %s', (child) => {
            // Arrange
            const composite = createCompositeCommand(testReactivity);

            // Act
            const unregister = (): void => composite.unregister(child as unknown as Command);

            // Assert
            expect(unregister).toThrow('ArgumentNullException');
        });

        it('rejects a child that was never registered', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);

            // Act
            const unregister = (): void => composite.unregister(child);

            // Assert
            expect(unregister).toThrow('InvalidOperationException');
        });
    });

    describe('has', () => {
        it('returns false for an unregistered child', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);

            // Act
            const registered = composite.has(child);

            // Assert
            expect(registered).toBe(false);
        });

        it('returns true for a registered child', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);
            composite.register(child);

            // Act
            const registered = composite.has(child);

            // Assert
            expect(registered).toBe(true);
        });
    });

    describe('clear', () => {
        it('removes every registered child and disables execution', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const first = createCommand<number>(testReactivity, () => undefined);
            const second = createCommand<number>(testReactivity, () => undefined);
            composite.register(first);
            composite.register(second);
            expect(composite.canExecute()).toBe(true);

            // Act
            composite.clear();

            // Assert
            expect(composite.count()).toBe(0);
            expect(composite.has(first)).toBe(false);
            expect(composite.has(second)).toBe(false);
            expect(composite.canExecute()).toBe(false);
        });

        it('accepts an already empty queue', () => {
            // Arrange
            const composite = createCompositeCommand(testReactivity);

            // Act
            composite.clear();

            // Assert
            expect(composite.count()).toBe(0);
            expect(composite.canExecute()).toBe(false);
        });
    });

    describe('count', () => {
        it('starts at zero', () => {
            // Arrange
            const composite = createCompositeCommand(testReactivity);

            // Act
            const count = composite.count();

            // Assert
            expect(count).toBe(0);
        });

        it('increases when a child is registered', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            composite.register(createCommand<number>(testReactivity, () => undefined));
            expect(composite.count()).toBe(1);

            // Act
            composite.register(createCommand<number>(testReactivity, () => undefined));

            // Assert
            expect(composite.count()).toBe(2);
        });

        it('decreases when a child is removed', () => {
            // Arrange
            const composite = createCompositeCommand<number>(testReactivity);
            const child = createCommand<number>(testReactivity, () => undefined);
            composite.register(child);
            expect(composite.count()).toBe(1);

            // Act
            composite.unregister(child);

            // Assert
            expect(composite.count()).toBe(0);
        });
    });

    describe('execute', () => {
        it('runs every child in registration order', () => {
            // Arrange
            const order: Array<string> = [];
            const composite = createCompositeCommand<string>(testReactivity);
            composite.register(
                createCommand<string>(testReactivity, (parameter) =>
                    order.push(`first-${parameter}`),
                ),
            );
            composite.register(
                createCommand<string>(testReactivity, (parameter) =>
                    order.push(`second-${parameter}`),
                ),
            );
            composite.register(
                createCommand<string>(testReactivity, (parameter) =>
                    order.push(`third-${parameter}`),
                ),
            );

            // Act
            composite.execute('go');

            // Assert
            expect(order).toEqual(['first-go', 'second-go', 'third-go']);
        });

        it('passes the same parameter to every child', () => {
            // Arrange
            const first = vi.fn();
            const second = vi.fn();
            const composite = createCompositeCommand<number>(testReactivity);
            composite.register(createCommand<number>(testReactivity, first));
            composite.register(createCommand<number>(testReactivity, second));

            // Act
            composite.execute(5);

            // Assert
            expect(first).toHaveBeenCalledExactlyOnceWith(5);
            expect(second).toHaveBeenCalledExactlyOnceWith(5);
        });

        it('leaves an empty queue disabled when executed', () => {
            // Arrange
            const composite = createCompositeCommand<void>(testReactivity);

            // Act
            composite.execute();

            // Assert
            expect(composite.canExecute()).toBe(false);
            expect(composite.count()).toBe(0);
        });

        it('does not run any child while the external gate is false', () => {
            // Arrange
            const handler = vi.fn();
            const composite = createCompositeCommand<void>(
                testReactivity,
                testReactivity.signal(false),
            );
            composite.register(createCommand<void>(testReactivity, handler));

            // Act
            composite.execute();

            // Assert
            expect(handler).not.toHaveBeenCalled();
        });

        it('does not run any child when one child is disabled', () => {
            // Arrange
            const handler = vi.fn();
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(createCommand<void>(testReactivity, handler));
            composite.register(
                createCommand<void>(testReactivity, handler, testReactivity.signal(false)),
            );
            composite.register(createCommand<void>(testReactivity, handler));

            // Act
            composite.execute();

            // Assert
            expect(handler).not.toHaveBeenCalled();
        });

        it('finishes all synchronous handlers before returning', () => {
            // Arrange
            const order: Array<string> = [];
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(createCommand<void>(testReactivity, () => order.push('child')));

            // Act
            composite.execute();
            order.push('after-execute');

            // Assert
            expect(order).toEqual(['child', 'after-execute']);
        });

        it('rechecks a later child that an earlier child disables', () => {
            // Arrange
            const gate = testReactivity.signal(true);
            const skipped = vi.fn();
            const completed = vi.fn();
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(createCommand<void>(testReactivity, () => gate.set(false)));
            composite.register(createCommand<void>(testReactivity, skipped, gate));
            composite.register(createCommand<void>(testReactivity, completed));

            // Act
            composite.execute();

            // Assert
            expect(skipped).not.toHaveBeenCalled();
            expect(completed).toHaveBeenCalledOnce();
        });

        it('propagates a child failure without starting later children', () => {
            // Arrange
            const failure = new Error('child failed');
            const later = vi.fn();
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(
                createCommand<void>(testReactivity, () => {
                    throw failure;
                }),
            );
            composite.register(createCommand<void>(testReactivity, later));

            // Act
            const execute = (): void => composite.execute();

            // Assert
            expect(execute).toThrow(failure);
            expect(later).not.toHaveBeenCalled();
        });
    });

    describe('canExecute', () => {
        it('is false for an empty queue', () => {
            // Arrange
            const composite = createCompositeCommand(testReactivity);

            // Act
            const allowed = composite.canExecute();

            // Assert
            expect(allowed).toBe(false);
        });

        it('is true when every registered child is executable', () => {
            // Arrange
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(createCommand<void>(testReactivity, () => undefined));

            // Act
            const allowed = composite.canExecute();

            // Assert
            expect(allowed).toBe(true);
        });

        it('is false when one registered child is disabled', () => {
            // Arrange
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(createCommand<void>(testReactivity, () => undefined));
            composite.register(
                createCommand<void>(testReactivity, () => undefined, testReactivity.signal(false)),
            );

            // Act
            const allowed = composite.canExecute();

            // Assert
            expect(allowed).toBe(false);
        });

        it('is false when its external gate is false', () => {
            // Arrange
            const composite = createCompositeCommand<void>(
                testReactivity,
                testReactivity.signal(false),
            );
            composite.register(createCommand<void>(testReactivity, () => undefined));

            // Act
            const allowed = composite.canExecute();

            // Assert
            expect(allowed).toBe(false);
        });

        it('becomes executable when its first child is registered', () => {
            // Arrange
            const composite = createCompositeCommand<void>(testReactivity);
            expect(composite.canExecute()).toBe(false);

            // Act
            composite.register(createCommand<void>(testReactivity, () => undefined));

            // Assert
            expect(composite.canExecute()).toBe(true);
        });

        it('becomes disabled when its last child is removed', () => {
            // Arrange
            const composite = createCompositeCommand<void>(testReactivity);
            const child = createCommand<void>(testReactivity, () => undefined);
            composite.register(child);
            expect(composite.canExecute()).toBe(true);

            // Act
            composite.unregister(child);

            // Assert
            expect(composite.canExecute()).toBe(false);
        });

        it.each([false, true])('reacts when a child gate becomes %s', (allowed) => {
            // Arrange
            const gate = testReactivity.signal(!allowed);
            const composite = createCompositeCommand<void>(testReactivity);
            composite.register(createCommand<void>(testReactivity, () => undefined, gate));
            expect(composite.canExecute()).toBe(!allowed);

            // Act
            gate.set(allowed);

            // Assert
            expect(composite.canExecute()).toBe(allowed);
        });

        it('reacts when its external gate changes', () => {
            // Arrange
            const gate = testReactivity.signal(false);
            const composite = createCompositeCommand<void>(testReactivity, gate);
            composite.register(createCommand<void>(testReactivity, () => undefined));
            expect(composite.canExecute()).toBe(false);

            // Act
            gate.set(true);

            // Assert
            expect(composite.canExecute()).toBe(true);
        });
    });
});
