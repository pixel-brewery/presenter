// #region Imports

import { Trackable } from '@pixel-brewery/presenter-core';
import { describe, expect, it } from 'vitest';
import { computed } from 'vue';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { withUndoRedo } from './withUndoRedo.js';

// #endregion

describe('withUndoRedo', () => {
    it('connects the tracked model to the Trackable commands of the presenter', () => {
        class NoteViewPresenter extends Trackable(ViewPresenter) {
            public readonly note = withUndoRedo(this, 'first');
        }
        const presenter = new NoteViewPresenter();
        const canUndo = computed(() => presenter.undoCommand.canExecute());

        expect(canUndo.value).toBe(false);

        presenter.note.value.set('second');

        expect(canUndo.value).toBe(true);

        presenter.undoCommand.execute();

        expect(presenter.note.value()).toBe('first');
        expect(presenter.redoCommand.canExecute()).toBe(true);
    });
});
