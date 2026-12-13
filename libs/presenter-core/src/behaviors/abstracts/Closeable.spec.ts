// #region Imports

import { describe, expect, it } from 'vitest';
import { ViewPresenter } from '../../presenters/abstracts/ViewPresenter.js';
import { testReactivity } from '../../reactivity/testReactivity.js';
import { Closeable } from './Closeable.js';

// #endregion

class OrderDialogViewPresenter extends Closeable(ViewPresenter) {
    // #region Fields

    private _closeCount = 0;

    // #endregion

    // #region Properties

    public get closeCount(): number {
        return this._closeCount;
    }

    // #endregion

    // #region Methods

    public override onExecuteClose(): void {
        this._closeCount += 1;
    }

    // #endregion
}

class BareDialogViewPresenter extends Closeable(ViewPresenter) {}

describe('Closeable presenter behavior', () => {
    it('runs the close hook when the close command executes', () => {
        // Arrange
        const presenter = new OrderDialogViewPresenter(testReactivity);

        // Act
        presenter.closeCommand.execute();

        // Assert
        expect(presenter.closeCount).toBe(1);
        expect(presenter.canClose()).toBe(true);
    });

    it('does not run the close hook while closing is disabled', () => {
        // Arrange
        const presenter = new OrderDialogViewPresenter(testReactivity);
        presenter.setCanExecuteClose(false);

        // Act
        presenter.closeCommand.execute();

        // Assert
        expect(presenter.closeCount).toBe(0);
        expect(presenter.canClose()).toBe(false);
        expect(presenter.closeCommand.canExecute()).toBe(false);
    });

    it('allows closing again once it is re-enabled', () => {
        // Arrange
        const presenter = new OrderDialogViewPresenter(testReactivity);
        presenter.setCanExecuteClose(false);

        // Act
        presenter.setCanExecuteClose(true);

        // Assert
        expect(presenter.canClose()).toBe(true);
        expect(presenter.closeCommand.canExecute()).toBe(true);
    });

    it('does nothing when the presenter did not override the close hook', () => {
        // Arrange
        const presenter = new BareDialogViewPresenter(testReactivity);

        // Act
        const close = (): void => presenter.closeCommand.execute();

        // Assert
        expect(close).not.toThrow();
        expect(presenter.canClose()).toBe(true);
    });
});
