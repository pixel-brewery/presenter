// #region Imports

import { describe, expect, it } from 'vitest';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { testReactivity } from '../reactivity/testReactivity.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import type { ITrackableSignal } from '../signals/interfaces/ITrackableSignal.js';
import type { TrackableSignalOptions } from '../signals/TrackableSignalOptions.js';
import { Trackable } from './abstracts/Trackable.js';
import { createUndoRedo } from './createUndoRedo.js';

// #endregion

class DraftViewPresenter extends Trackable(ViewPresenter) {
    // #region Methods

    public track<TModel>(
        initialValue: WritableSignal<TModel> | TModel,
        options?: TrackableSignalOptions<TModel>,
    ): ITrackableSignal<TModel> {
        return createUndoRedo(this.reactivity, this, initialValue, options);
    }

    // #endregion
}

describe('createUndoRedo', () => {
    it('returns a history seeded with the initial value', () => {
        // Arrange
        const presenter = new DraftViewPresenter(testReactivity);

        // Act
        const model = presenter.track('draft');

        // Assert
        expect(model.value()).toBe('draft');
        expect(model.history().map((entry) => entry.value)).toEqual(['draft']);
        expect(model.canUndo()).toBe(false);
    });

    it('tracks an existing writable signal instead of copying it', () => {
        // Arrange
        const presenter = new DraftViewPresenter(testReactivity);
        const source = testReactivity.signal(1);

        // Act
        const model = presenter.track(source);
        source.set(2);

        // Assert
        expect(model.value).toBe(source);
        expect(model.history().map((entry) => entry.value)).toEqual([1, 2]);
    });

    it('applies the given history options', () => {
        // Arrange
        const presenter = new DraftViewPresenter(testReactivity);
        const model = presenter.track(0, { capacity: 2 });
        model.value.set(1);

        // Act
        model.value.set(2);

        // Assert
        expect(model.history().map((entry) => entry.value)).toEqual([1, 2]);
    });

    it('binds the undo and redo commands of its host to the returned history', () => {
        // Arrange
        const presenter = new DraftViewPresenter(testReactivity);
        const model = presenter.track(0);
        model.value.set(1);

        // Act
        presenter.undoCommand.execute();

        // Assert
        expect(model.value()).toBe(0);
        expect(presenter.redoCommand.canExecute()).toBe(true);
        expect(presenter.undoCommand.canExecute()).toBe(false);
    });

    it('rebinds its host to the most recently created history', () => {
        // Arrange
        const presenter = new DraftViewPresenter(testReactivity);
        const first = presenter.track(0);
        const second = presenter.track('a');
        first.value.set(1);
        second.value.set('b');

        // Act
        presenter.undoCommand.execute();

        // Assert
        expect(second.value()).toBe('a');
        expect(first.value()).toBe(1);
    });

    it('keeps the histories of different hosts apart', () => {
        // Arrange
        const first = new DraftViewPresenter(testReactivity);
        const second = new DraftViewPresenter(testReactivity);
        const firstModel = first.track(0);
        const secondModel = second.track(0);
        firstModel.value.set(1);

        // Act
        const actual = second.undoCommand.canExecute();

        // Assert
        expect(actual).toBe(false);
        expect(secondModel.canUndo()).toBe(false);
    });
});
