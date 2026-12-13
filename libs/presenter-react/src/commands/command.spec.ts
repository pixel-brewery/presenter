// #region Imports

import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { effect } from '@preact/signals-core';
import { describe, expect, it } from 'vitest';
import { command } from './command.js';

// #endregion

describe('command', () => {
    it('executes with the parameter while its Preact-backed gate is open', () => {
        // Arrange
        const canSave = preactReactivity.signal(true);
        const saved: Array<string> = [];
        const saveCommand = command<string>((id) => saved.push(id), canSave.asReadonly());

        // Act
        saveCommand.execute('order-1');
        canSave.set(false);
        saveCommand.execute('order-2');

        // Assert
        expect(saved).toEqual(['order-1']);
    });

    it('notifies a Preact effect when the gate changes', () => {
        // Arrange
        const canSave = preactReactivity.signal(true);
        const saveCommand = command<void>(() => undefined, canSave.asReadonly());
        const observed: Array<boolean> = [];
        const stop = effect(() => {
            observed.push(saveCommand.canExecute());
        });

        // Act
        canSave.set(false);
        stop();

        // Assert
        expect(observed).toEqual([true, false]);
    });
});
