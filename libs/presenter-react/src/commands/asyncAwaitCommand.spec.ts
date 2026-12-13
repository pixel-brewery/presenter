// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { asyncAwaitCommand } from './asyncAwaitCommand.js';

// #endregion

describe('asyncAwaitCommand', () => {
    it('records the result of the last execution', async () => {
        // Arrange
        const totalCommand = asyncAwaitCommand<number, number>((amount) =>
            Promise.resolve(amount * 2),
        );

        // Act
        totalCommand.execute(21);
        await vi.waitFor(() => expect(totalCommand.isExecuting()).toBe(false));

        // Assert
        expect(totalCommand.result()).toBe(42);
        expect(totalCommand.error()).toBeNull();
    });

    it('records the error of a failed execution', async () => {
        // Arrange
        const failingCommand = asyncAwaitCommand<void, number>(() =>
            Promise.reject(new Error('offline')),
        );

        // Act
        failingCommand.execute();
        await vi.waitFor(() => expect(failingCommand.isExecuting()).toBe(false));

        // Assert
        expect(failingCommand.error()?.message).toBe('offline');
        expect(failingCommand.result()).toBeNull();
    });
});
