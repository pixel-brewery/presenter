// #region Imports

import { describe, expect, it } from 'vitest';
import { ViewPresenter } from '../../presenters/abstracts/ViewPresenter.js';
import { testReactivity } from '../../reactivity/testReactivity.js';
import type { ITrackableSignal } from '../../signals/interfaces/ITrackableSignal.js';
import { createUndoRedo } from '../createUndoRedo.js';
import { Closeable } from './Closeable.js';
import { Trackable } from './Trackable.js';

// #endregion

class TrackedPresenter extends Trackable(Closeable(ViewPresenter)) {
    // #region Fields

    public readonly model: ITrackableSignal<number> = createUndoRedo(this.reactivity, this, 0);

    // #endregion
}

class UnconfiguredPresenter extends Trackable(ViewPresenter) {}

describe('Trackable presenter behavior', () => {
    it('opens the undo command gate after the model changes', () => {
        // Arrange
        const presenter = new TrackedPresenter(testReactivity);
        const initiallyEnabled = presenter.undoCommand.canExecute();

        // Act
        presenter.model.value.set(1);

        // Assert
        expect(initiallyEnabled).toBe(false);
        expect(presenter.canUndo()).toBe(true);
        expect(presenter.undoCommand.canExecute()).toBe(true);
        expect(presenter.closeCommand.canExecute()).toBe(true);
    });

    it('restores the previous model through its undo command', () => {
        // Arrange
        const presenter = new TrackedPresenter(testReactivity);
        presenter.model.value.set(1);

        // Act
        presenter.undoCommand.execute();

        // Assert
        expect(presenter.model.value()).toBe(0);
        expect(presenter.canUndo()).toBe(false);
        expect(presenter.canRedo()).toBe(true);
        expect(presenter.redoCommand.canExecute()).toBe(true);
    });

    it('restores an undone value through its redo command', () => {
        // Arrange
        const presenter = new TrackedPresenter(testReactivity);
        presenter.model.value.set(1);
        presenter.undoCommand.execute();

        // Act
        presenter.redoCommand.execute();

        // Assert
        expect(presenter.model.value()).toBe(1);
        expect(presenter.canUndo()).toBe(true);
        expect(presenter.canRedo()).toBe(false);
    });

    it('clears both history directions when disposed', () => {
        // Arrange
        const presenter = new TrackedPresenter(testReactivity);
        presenter.model.value.set(1);
        presenter.model.value.set(2);
        presenter.undoCommand.execute();

        // Act
        presenter.dispose();

        // Assert
        expect(presenter.model.history()).toEqual([]);
        expect(presenter.canUndo()).toBe(false);
        expect(presenter.canRedo()).toBe(false);
        expect(presenter.disposed()).toBe(true);
    });

    it('keeps independently configured presenter histories separate', () => {
        // Arrange
        const first = new TrackedPresenter(testReactivity);
        const second = new TrackedPresenter(testReactivity);
        first.model.value.set(1);
        second.model.value.set(9);

        // Act
        first.undoCommand.execute();

        // Assert
        expect(first.model.value()).toBe(0);
        expect(second.model.value()).toBe(9);
        expect(second.canUndo()).toBe(true);
    });

    it('explains a missing setup when a Trackable member is read', () => {
        // Arrange
        const presenter = new UnconfiguredPresenter(testReactivity);

        // Act
        const readCommand = (): unknown => presenter.undoCommand;

        // Assert
        expect(readCommand).toThrow(
            'withUndoRedo() must be called in the constructor before accessing Trackable properties.',
        );
    });
});
