// #region Imports

import { Trackable } from '@pixel-brewery/presenter-core';
import { flushSync, mount, unmount } from 'svelte';
import SignalReader from '../reactivity/SignalReader.svelte';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { withUndoRedo } from './withUndoRedo.js';

// #endregion

class DraftViewPresenter extends Trackable(ViewPresenter) {
    public readonly draft = withUndoRedo(this, 'first');
}

describe('withUndoRedo', () => {
    it('connects the tracked model to the presenter undo and redo commands', () => {
        const presenter = new DraftViewPresenter();

        presenter.draft.value.set('second');
        presenter.undoCommand.execute();
        const undone = presenter.draft.value();
        presenter.redoCommand.execute();

        expect(undone).toBe('first');
        expect(presenter.draft.value()).toBe('second');
    });

    it('keeps the undo gate observable by Svelte', () => {
        const presenter = new DraftViewPresenter();
        const target = document.createElement('div');
        const component = mount(SignalReader, {
            target,
            props: { read: presenter.undoCommand.canExecute },
        });

        flushSync();
        presenter.draft.value.set('second');
        flushSync();

        expect(target.querySelector('output')?.textContent).toBe('true');

        void unmount(component);
    });
});
