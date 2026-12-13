// #region Imports

import { describe, expect, it } from 'vitest';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import type { ReadonlySignal } from '../reactivity/ReadonlySignal.js';
import { testReactivity } from '../reactivity/testReactivity.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import { Hydratable } from './abstracts/Hydratable.js';
import type { PresenterBehaviorBase } from './PresenterBehaviorBase.js';
import type { PresenterBehaviorReturn } from './PresenterBehaviorReturn.js';

// #endregion

interface IRefreshable {
    readonly refreshCount: ReadonlySignal<number>;
    refresh(): void;
}

function Refreshable<T extends PresenterBehaviorBase>(
    base: T,
): PresenterBehaviorReturn<T, IRefreshable> {
    abstract class RefreshablePresenter extends base implements IRefreshable {
        // #region Fields

        private readonly _refreshCount: WritableSignal<number> = this.reactivity.signal(0);

        // #endregion

        // #region Properties

        public get refreshCount(): ReadonlySignal<number> {
            return this._refreshCount.asReadonly();
        }

        // #endregion

        // #region Methods

        public refresh(): void {
            this._refreshCount.update((count) => count + 1);
        }

        // #endregion
    }

    return RefreshablePresenter as PresenterBehaviorReturn<T, IRefreshable>;
}

class RefreshableOrderViewPresenter extends Refreshable(ViewPresenter) {}

class HydratingRefreshableOrderViewPresenter extends Refreshable(Hydratable(ViewPresenter)) {}

class PlainOrderViewPresenter extends ViewPresenter {}

describe('Presenter behavior mixin types', () => {
    it('lets a consumer author a behavior that keeps the members of the presenter it extends', () => {
        // Arrange
        const presenter = new RefreshableOrderViewPresenter(testReactivity);

        // Act
        presenter.refresh();

        // Assert
        expect(presenter.refreshCount()).toBe(1);
        expect(presenter.isLoading()).toBe(false);
        expect(presenter.initialized()).toBe(false);
    });

    it('stacks a consumer behavior on top of a behavior ngpel ships', () => {
        // Arrange
        const presenter = new HydratingRefreshableOrderViewPresenter(testReactivity);

        // Act
        presenter.refresh();

        // Assert
        expect(presenter.refreshCount()).toBe(1);
        expect(presenter.isHydrating()).toBe(true);
    });

    it('does not add the behavior to a presenter it was never applied to', () => {
        // Arrange
        const presenter = new PlainOrderViewPresenter(testReactivity);

        // Act
        const actual = 'refresh' in presenter;

        // Assert
        expect(actual).toBe(false);
    });
});
