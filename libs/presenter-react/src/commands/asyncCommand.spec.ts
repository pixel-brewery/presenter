// #region Imports

import { effect } from '@preact/signals-core';
import { describe, expect, it } from 'vitest';
import { asyncCommand } from './asyncCommand.js';

// #endregion

describe('asyncCommand', () => {
    it('closes its gate while the handler is pending and reopens it after settling', async () => {
        // Arrange
        let finish: () => void = () => undefined;
        const loadCommand = asyncCommand<void>(
            () => new Promise<void>((resolve) => (finish = resolve)),
        );
        const observed: Array<boolean> = [];
        const stop = effect(() => {
            observed.push(loadCommand.isExecuting());
        });

        // Act
        loadCommand.execute();
        finish();
        await Promise.resolve();
        await Promise.resolve();
        stop();

        // Assert
        expect(observed).toEqual([false, true, false]);
        expect(loadCommand.canExecute()).toBe(true);
    });
});
