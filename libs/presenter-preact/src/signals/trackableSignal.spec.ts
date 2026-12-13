// #region Imports

import { describe, expect, it } from 'vitest';
import { trackableSignal } from './trackableSignal.js';

// #endregion

describe('trackableSignal', () => {
    it('undoes and redoes recorded writes', () => {
        // Arrange
        const title = trackableSignal('Draft');
        title.value.set('Final');

        // Act
        title.undo();
        const undone = title.value();
        title.redo();

        // Assert
        expect(undone).toBe('Draft');
        expect(title.value()).toBe('Final');
        expect(title.canRedo()).toBe(false);
    });
});
