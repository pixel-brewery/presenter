// #region Imports

import { Trackable } from '@pixel-brewery/presenter-core';
import { describe, expect, it } from 'vitest';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { withUndoRedo } from './withUndoRedo.js';

// #endregion

class NoteViewPresenter extends Trackable(ViewPresenter) {
    // #region Fields

    private readonly _note = withUndoRedo(this, 'first');

    // #endregion

    // #region Methods

    public write(text: string): void {
        this._note.value.set(text);
    }

    public read(): string {
        return this._note.value();
    }

    // #endregion
}

describe('withUndoRedo', () => {
    it('connects the tracked model to the presenter undo and redo commands', () => {
        // Arrange
        const presenter = new NoteViewPresenter();
        presenter.write('second');

        // Act
        presenter.undoCommand.execute();
        const undone = presenter.read();
        presenter.redoCommand.execute();

        // Assert
        expect(undone).toBe('first');
        expect(presenter.read()).toBe('second');
        expect(presenter.canUndo()).toBe(true);
        expect(presenter.canRedo()).toBe(false);
    });
});
