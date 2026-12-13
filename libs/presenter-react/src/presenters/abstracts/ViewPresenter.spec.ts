// #region Imports

import { Closeable, type AsyncCommand } from '@pixel-brewery/presenter-core';
import { effect } from '@preact/signals-core';
import { describe, expect, it, vi } from 'vitest';
import { asyncCommand } from '../../commands/asyncCommand.js';
import { ViewPresenter } from './ViewPresenter.js';

// #endregion

class OrderDialogViewPresenter extends Closeable(ViewPresenter) {
    // #region Fields

    private _closed = false;
    private _finishSave: () => void = () => undefined;
    private readonly _saveCommand: AsyncCommand<void> = asyncCommand<void>(
        () => new Promise<void>((resolve) => (this._finishSave = resolve)),
        undefined,
        this.loadingRef,
    );

    // #endregion

    // #region Properties

    public get closed(): boolean {
        return this._closed;
    }

    public get saveCommand(): AsyncCommand<void> {
        return this._saveCommand;
    }

    // #endregion

    // #region Methods

    public finishSave(): void {
        this._finishSave();
    }

    public override onExecuteClose(): void {
        this._closed = true;
    }

    // #endregion
}

describe('ViewPresenter', () => {
    it('constructs without arguments and composes presenter behaviors', () => {
        // Arrange
        const presenter = new OrderDialogViewPresenter();

        // Act
        presenter.setCanExecuteClose(false);
        presenter.closeCommand.execute();
        presenter.setCanExecuteClose(true);
        presenter.closeCommand.execute();

        // Assert
        expect(presenter.closed).toBe(true);
    });

    it('feeds its Preact-tracked loading state from an asynchronous command', async () => {
        // Arrange
        const presenter = new OrderDialogViewPresenter();
        const observed: Array<boolean> = [];
        const stop = effect(() => {
            observed.push(presenter.isLoading());
        });

        // Act
        presenter.saveCommand.execute();
        presenter.finishSave();
        await vi.waitFor(() => expect(presenter.isLoading()).toBe(false));
        stop();

        // Assert
        expect(observed).toEqual([false, true, false]);
    });

    it('marks itself disposed and aborts its work on dispose', () => {
        // Arrange
        const presenter = new OrderDialogViewPresenter();
        presenter.initialize();

        // Act
        presenter.dispose();

        // Assert
        expect(presenter.initialized()).toBe(true);
        expect(presenter.disposed()).toBe(true);
    });
});
