// #region Imports

import { type Observable, Subject } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { testReactivity } from '../reactivity/testReactivity.js';
import { ViewPresenter } from './abstracts/ViewPresenter.js';
import { disposeViewPresenter } from './disposeViewPresenter.js';
import type { IViewPresenter } from './interfaces/IViewPresenter.js';

// #endregion

class TestViewPresenter extends ViewPresenter {
    public disposalCount = 0;

    // #region Properties

    public get cancellation(): AbortSignal {
        return this.abortRef.signal;
    }

    // #endregion

    // #region Methods

    public override dispose(): void {
        this.disposalCount += 1;
        super.dispose();
    }

    public runStream<T>(stream: Observable<T>): Observable<T> {
        return this.withLoading(stream);
    }

    // #endregion
}

/**
 * Creates a presenter whose `disposed` signal never turns `true`, so only the re-entrancy guard of
 * {@link disposeViewPresenter} can prevent a repeated teardown.
 */
function createStickyPresenter(onDispose: (presenter: IViewPresenter) => void): IViewPresenter {
    const presenter: IViewPresenter = {
        isLoading: testReactivity.signal(false).asReadonly(),
        disposed: testReactivity.signal(false).asReadonly(),
        initialized: testReactivity.signal(false).asReadonly(),
        initialize: (): void => undefined,
        dispose: (): void => onDispose(presenter),
    };

    return presenter;
}

describe('disposeViewPresenter', () => {
    it('disposes itself when its injection scope is destroyed', () => {
        // Arrange
        const presenter = new TestViewPresenter(testReactivity);

        // Act
        disposeViewPresenter(presenter);

        // Assert
        expect(presenter.disposed()).toBe(true);
        expect(presenter.cancellation.aborted).toBe(true);
        expect(presenter.disposalCount).toBe(1);
    });

    it('skips scope teardown after the presenter was explicitly disposed', () => {
        // Arrange
        const presenter = new TestViewPresenter(testReactivity);
        presenter.dispose();

        // Act
        disposeViewPresenter(presenter);

        // Assert
        expect(presenter.disposalCount).toBe(1);
    });

    it('releases pending wrapped Observable subscriptions when the scope is destroyed', () => {
        // Arrange
        const presenter = new TestViewPresenter(testReactivity);
        const tracked = presenter.runStream(new Subject<number>());
        const first = tracked.subscribe();
        const second = tracked.subscribe();

        // Act
        disposeViewPresenter(presenter);

        // Assert
        expect(first.closed).toBe(true);
        expect(second.closed).toBe(true);
        expect(presenter.isLoading()).toBe(false);
    });

    it('disposes a presenter only once when several scopes tear it down', () => {
        // Arrange
        const dispose = vi.fn();
        const presenter = createStickyPresenter(dispose);
        disposeViewPresenter(presenter);

        // Act
        disposeViewPresenter(presenter);

        // Assert
        expect(dispose).toHaveBeenCalledOnce();
    });

    it('does not re-enter a presenter whose disposal tears down its own scope', () => {
        // Arrange
        const dispose = vi.fn((self: IViewPresenter): void => disposeViewPresenter(self));
        const presenter = createStickyPresenter(dispose);

        // Act
        disposeViewPresenter(presenter);

        // Assert
        expect(dispose).toHaveBeenCalledOnce();
    });
});
