// #region Imports

import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { describe, expect, it } from 'vitest';
import { command } from './command.js';
import { compositeCommand } from './compositeCommand.js';

// #endregion

describe('compositeCommand', () => {
    it('executes its children in order only while every child can execute', () => {
        // Arrange
        const canPublish = preactReactivity.signal(true);
        const executed: Array<string> = [];
        const saveAll = compositeCommand<void>();
        saveAll.register(command<void>(() => executed.push('draft')));
        saveAll.register(command<void>(() => executed.push('publish'), canPublish.asReadonly()));

        // Act
        saveAll.execute();
        canPublish.set(false);
        saveAll.execute();

        // Assert
        expect(executed).toEqual(['draft', 'publish']);
        expect(saveAll.canExecute()).toBe(false);
    });
});
