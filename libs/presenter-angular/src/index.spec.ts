// #region Imports

import { type DestroyRef, type Signal, signal, type WritableSignal } from '@angular/core';
import { Observable, Subject, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import {
    Closeable,
    DEFAULT_PAGE_SIZE,
    Hydratable,
    type HydrationOperation,
    Lockable,
    map,
    Pageable,
    pipe,
    type PresenterBehaviorBase,
    type PresenterBehaviorReturn,
    Refreshable,
    SignalSubject,
    ViewPresenter,
} from './index.js';

// #endregion

describe('Closeable (parity with @pixel-brewery/ngpel-mvp)', () => {
    /** A destruction scope the spec drives by hand: it hands out a `DestroyRef` and replays its callbacks. */
    interface IFakeDestroyScope {
        readonly destroyRef: DestroyRef;
        destroy(): void;
    }

    /** Creates a destruction scope for a consumer constructed directly instead of through `TestBed`. */
    function createFakeDestroyScope(): IFakeDestroyScope {
        const callbacks: Array<() => void> = [];
        const destroyRef: DestroyRef = {
            destroyed: false,
            onDestroy: (callback: () => void): (() => void) => {
                callbacks.push(callback);

                return (): void => {
                    const index = callbacks.indexOf(callback);

                    if (index !== -1) {
                        callbacks.splice(index, 1);
                    }
                };
            },
        };

        return {
            destroyRef,
            destroy: (): void => {
                for (const callback of [...callbacks]) {
                    callback();
                }
            },
        };
    }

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
            const presenter = new OrderDialogViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.closeCommand.execute();

            // Assert
            expect(presenter.closeCount).toBe(1);
            expect(presenter.canClose()).toBe(true);
        });

        it('does not run the close hook while closing is disabled', () => {
            // Arrange
            const presenter = new OrderDialogViewPresenter(createFakeDestroyScope().destroyRef);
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
            const presenter = new OrderDialogViewPresenter(createFakeDestroyScope().destroyRef);
            presenter.setCanExecuteClose(false);

            // Act
            presenter.setCanExecuteClose(true);

            // Assert
            expect(presenter.canClose()).toBe(true);
            expect(presenter.closeCommand.canExecute()).toBe(true);
        });

        it('does nothing when the presenter did not override the close hook', () => {
            // Arrange
            const presenter = new BareDialogViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const close = (): void => presenter.closeCommand.execute();

            // Assert
            expect(close).not.toThrow();
            expect(presenter.canClose()).toBe(true);
        });
    });
});

describe('Refreshable (parity with @pixel-brewery/ngpel-mvp)', () => {
    class TestRefreshablePresenter extends Refreshable(ViewPresenter) {
        // #region Fields

        private readonly _refresh = vi.fn();

        // #endregion

        // #region Properties

        public get refresh(): ReturnType<typeof vi.fn> {
            return this._refresh;
        }

        // #endregion

        // #region Methods

        public override onExecuteRefresh(): void {
            this._refresh();
        }

        public startLoading(): void {
            this.loadingRef.enter();
        }

        public finishLoading(): void {
            this.loadingRef.leave();
        }

        // #endregion
    }

    function createDestroyRef(): DestroyRef {
        return {
            destroyed: false,
            onDestroy: (): (() => void) => (): void => undefined,
        };
    }

    describe('Refreshable presenter behavior', () => {
        it('delegates an explicit refresh while the presenter is idle', () => {
            // Arrange
            const presenter = new TestRefreshablePresenter(createDestroyRef());

            // Act
            presenter.refreshCommand.execute();

            // Assert
            expect(presenter.refresh).toHaveBeenCalledOnce();
            expect(presenter.canRefresh()).toBe(true);
        });

        it('rejects a refresh while a load is active', () => {
            // Arrange
            const presenter = new TestRefreshablePresenter(createDestroyRef());
            presenter.startLoading();

            // Act
            presenter.refreshCommand.execute();

            // Assert
            expect(presenter.canRefresh()).toBe(false);
            expect(presenter.refresh).not.toHaveBeenCalled();
        });

        it('reopens the command gate when the last active load finishes', () => {
            // Arrange
            const presenter = new TestRefreshablePresenter(createDestroyRef());
            presenter.startLoading();
            const disabled = presenter.refreshCommand.canExecute();

            // Act
            presenter.finishLoading();

            // Assert
            expect(disabled).toBe(false);
            expect(presenter.canRefresh()).toBe(true);
            expect(presenter.refreshCommand.canExecute()).toBe(true);
        });
    });
});

describe('Pageable (parity with @pixel-brewery/ngpel-mvp)', () => {
    /** A destruction scope the spec drives by hand: it hands out a `DestroyRef` and replays its callbacks. */
    interface IFakeDestroyScope {
        readonly destroyRef: DestroyRef;
        destroy(): void;
    }

    /** Creates a destruction scope for a consumer constructed directly instead of through `TestBed`. */
    function createFakeDestroyScope(): IFakeDestroyScope {
        const callbacks: Array<() => void> = [];
        const destroyRef: DestroyRef = {
            destroyed: false,
            onDestroy: (callback: () => void): (() => void) => {
                callbacks.push(callback);

                return (): void => {
                    const index = callbacks.indexOf(callback);

                    if (index !== -1) {
                        callbacks.splice(index, 1);
                    }
                };
            },
        };

        return {
            destroyRef,
            destroy: (): void => {
                for (const callback of [...callbacks]) {
                    callback();
                }
            },
        };
    }

    class OrderListViewPresenter extends Pageable(ViewPresenter) {
        // #region Fields

        private _pageChangedCount = 0;

        // #endregion

        // #region Properties

        public get pageChangedCount(): number {
            return this._pageChangedCount;
        }

        // #endregion

        // #region Methods

        public override onPageChanged(): void {
            this._pageChangedCount += 1;
        }

        // #endregion
    }

    class WideOrderListViewPresenter extends Pageable(ViewPresenter, 50) {}

    describe('Pageable presenter behavior', () => {
        it('starts on the first page with the default page size', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const actual = presenter.currentPage();

            // Assert
            expect(actual).toBe(1);
            expect(presenter.skip()).toBe(0);
            expect(presenter.take()).toBe(DEFAULT_PAGE_SIZE);
            expect(presenter.total()).toBe(0);
        });

        it('moves the paging window for a one-based page number', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.pageChangedCommand.execute(3);

            // Assert
            expect(presenter.skip()).toBe(2 * DEFAULT_PAGE_SIZE);
            expect(presenter.currentPage()).toBe(3);
            expect(presenter.pageChangedCount).toBe(1);
        });

        it('moves the paging window for a zero-based page index', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.pageChangedCommand.execute({ pageIndex: 2 });

            // Assert
            expect(presenter.currentPage()).toBe(3);
            expect(presenter.pageChangedCount).toBe(1);
        });

        it('moves the paging window for a custom event carrying a page index', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.pageChangedCommand.execute({ detail: { pageIndex: 1 } });

            // Assert
            expect(presenter.currentPage()).toBe(2);
            expect(presenter.pageChangedCount).toBe(1);
        });

        it('ignores a parameter that names no page', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.pageChangedCommand.execute('second');

            // Assert
            expect(presenter.currentPage()).toBe(1);
            expect(presenter.pageChangedCount).toBe(0);
        });

        it('ignores a page number below the first page', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.pageChangedCommand.execute(0);

            // Assert
            expect(presenter.skip()).toBe(0);
            expect(presenter.pageChangedCount).toBe(0);
        });

        it('reports the total the presenter loaded', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.setTotal(120);

            // Assert
            expect(presenter.total()).toBe(120);
        });

        it('returns to the first page when the paging is reset', () => {
            // Arrange
            const presenter = new OrderListViewPresenter(createFakeDestroyScope().destroyRef);
            presenter.pageChangedCommand.execute(3);

            // Act
            presenter.resetPage();

            // Assert
            expect(presenter.skip()).toBe(0);
            expect(presenter.currentPage()).toBe(1);
        });

        it('uses the page size the composition configured', () => {
            // Arrange
            const presenter = new WideOrderListViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.pageChangedCommand.execute(2);

            // Assert
            expect(presenter.take()).toBe(50);
            expect(presenter.skip()).toBe(50);
        });
    });
});

describe('Lockable (parity with @pixel-brewery/ngpel-mvp)', () => {
    /** A destruction scope the spec drives by hand: it hands out a `DestroyRef` and replays its callbacks. */
    interface IFakeDestroyScope {
        readonly destroyRef: DestroyRef;
        destroy(): void;
    }

    /** Creates a destruction scope for a consumer constructed directly instead of through `TestBed`. */
    function createFakeDestroyScope(): IFakeDestroyScope {
        const callbacks: Array<() => void> = [];
        const destroyRef: DestroyRef = {
            destroyed: false,
            onDestroy: (callback: () => void): (() => void) => {
                callbacks.push(callback);

                return (): void => {
                    const index = callbacks.indexOf(callback);

                    if (index !== -1) {
                        callbacks.splice(index, 1);
                    }
                };
            },
        };

        return {
            destroyRef,
            destroy: (): void => {
                for (const callback of [...callbacks]) {
                    callback();
                }
            },
        };
    }

    class OrderViewPresenter extends Lockable(ViewPresenter) {
        // #region Methods

        public enterLock(): void {
            this.lockRef.enter();
        }

        public leaveLock(): void {
            this.lockRef.leave();
        }

        // #endregion
    }

    class HydratingOrderViewPresenter extends Lockable(Hydratable(ViewPresenter)) {
        // #region Fields

        private readonly _hydration: Subject<void> = new Subject<void>();

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            return this._hydration.asObservable();
        }

        public completeHydration(): void {
            this._hydration.complete();
        }

        // #endregion
    }

    class ReversedOrderViewPresenter extends Hydratable(Lockable(ViewPresenter)) {
        // #region Fields

        private readonly _hydration: Subject<void> = new Subject<void>();

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            return this._hydration.asObservable();
        }

        // #endregion
    }

    class HalfBuiltOrderViewPresenter extends Lockable(ViewPresenter) {
        // #region Fields

        public readonly isHydrating: Signal<boolean> | undefined = undefined;

        // #endregion
    }

    describe('Lockable presenter behavior', () => {
        it('stays locked until every nested lock is released', () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);
            presenter.enterLock();
            presenter.enterLock();

            // Act
            presenter.leaveLock();

            // Assert
            expect(presenter.isLocked()).toBe(true);
            expect(presenter.isInteractionLocked()).toBe(true);
        });

        it('locks the View while an operation runs', () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            void presenter.runLocked(() => new Promise<string>(() => undefined));

            // Assert
            expect(presenter.isInteractionLocked()).toBe(true);
        });

        it('releases the lock once the operation resolved', async () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);
            let complete: ((value: string) => void) | undefined;
            const running = presenter.runLocked(
                () =>
                    new Promise<string>((resolve) => {
                        complete = resolve;
                    }),
            );

            // Act
            complete?.('saved');

            // Assert
            await expect(running).resolves.toBe('saved');
            expect(presenter.isInteractionLocked()).toBe(false);
        });

        it('releases the lock when the operation throws', async () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const running = presenter.runLocked(() => {
                throw new Error('Save failed');
            });

            // Assert
            await expect(running).rejects.toThrow('Save failed');
            expect(presenter.isLocked()).toBe(false);
        });

        it('does not lock interaction while nothing holds a lock', () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.isLocked()).toBe(false);
            expect(presenter.isInteractionLocked()).toBe(false);
        });

        it('folds the hydration of a composed presenter into the interaction lock', () => {
            // Arrange
            const presenter = new HydratingOrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.isLocked()).toBe(false);
            expect(presenter.isInteractionLocked()).toBe(true);
        });

        it('unlocks interaction once the composed hydration finished', () => {
            // Arrange
            const presenter = new HydratingOrderViewPresenter(createFakeDestroyScope().destroyRef);
            presenter.initialize();

            // Act
            presenter.completeHydration();

            // Assert
            expect(presenter.isInteractionLocked()).toBe(false);
        });

        it('folds the hydration in regardless of the order the behaviors were composed in', () => {
            // Arrange
            const presenter = new ReversedOrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.isInteractionLocked()).toBe(true);
        });

        it('reports no hydration for a presenter that declared the signal but never assigned it', () => {
            // Arrange
            const presenter = new HalfBuiltOrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const actual = presenter.isInteractionLocked();

            // Assert
            expect(actual).toBe(false);
            expect(presenter.isLocked()).toBe(false);
        });

        it('releases every held lock when the presenter is disposed', () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);
            presenter.enterLock();

            // Act
            presenter.dispose();

            // Assert
            expect(presenter.isLocked()).toBe(false);
            expect(presenter.disposed()).toBe(true);
        });

        it('does not let an unbalanced release hide a later lock', () => {
            // Arrange
            const presenter = new OrderViewPresenter(createFakeDestroyScope().destroyRef);
            presenter.leaveLock();

            // Act
            presenter.enterLock();

            // Assert
            expect(presenter.isLocked()).toBe(true);
        });
    });
});

describe('Hydratable (parity with @pixel-brewery/ngpel-mvp)', () => {
    /** A destruction scope the spec drives by hand: it hands out a `DestroyRef` and replays its callbacks. */
    interface IFakeDestroyScope {
        readonly destroyRef: DestroyRef;
        destroy(): void;
    }

    /** Creates a destruction scope for a consumer constructed directly instead of through `TestBed`. */
    function createFakeDestroyScope(): IFakeDestroyScope {
        const callbacks: Array<() => void> = [];
        const destroyRef: DestroyRef = {
            destroyed: false,
            onDestroy: (callback: () => void): (() => void) => {
                callbacks.push(callback);

                return (): void => {
                    const index = callbacks.indexOf(callback);

                    if (index !== -1) {
                        callbacks.splice(index, 1);
                    }
                };
            },
        };

        return {
            destroyRef,
            destroy: (): void => {
                for (const callback of [...callbacks]) {
                    callback();
                }
            },
        };
    }

    class EmptyHydrationPresenter extends Hydratable(ViewPresenter) {}

    class StreamHydrationPresenter extends Hydratable(ViewPresenter) {
        // #region Fields

        private readonly _hydration: Subject<void> = new Subject<void>();

        // #endregion

        // #region Properties

        public get hydration(): Subject<void> {
            return this._hydration;
        }

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            return this._hydration.asObservable();
        }

        // #endregion
    }

    class CancelledHydrationPresenter extends Hydratable(ViewPresenter) {
        // #region Methods

        public override onHydrate(): HydrationOperation {
            return new Observable<unknown>((subscriber) => {
                subscriber.unsubscribe();
            });
        }

        // #endregion
    }

    class PromiseHydrationPresenter extends Hydratable(ViewPresenter) {
        // #region Fields

        private readonly _resolvers: Array<() => void> = [];

        // #endregion

        // #region Properties

        public get resolvers(): ReadonlyArray<() => void> {
            return this._resolvers;
        }

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            return new Promise<void>((resolve) => {
                this._resolvers.push(resolve);
            });
        }

        // #endregion
    }

    class FailingHydrationPresenter extends Hydratable(ViewPresenter) {
        // #region Fields

        private _hydrationError: unknown = undefined;

        // #endregion

        // #region Properties

        public get hydrationError(): unknown {
            return this._hydrationError;
        }

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            throw new Error('Hydration failed');
        }

        public override onHydrationError(error: unknown): void {
            this._hydrationError = error;
        }

        // #endregion
    }

    class RejectingHydrationPresenter extends Hydratable(ViewPresenter) {
        // #region Fields

        private _hydrationError: unknown = undefined;

        // #endregion

        // #region Properties

        public get hydrationError(): unknown {
            return this._hydrationError;
        }

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            return Promise.reject(new Error('Hydration rejected'));
        }

        public override onHydrationError(error: unknown): void {
            this._hydrationError = error;
        }

        // #endregion
    }

    class ErroringStreamHydrationPresenter extends Hydratable(ViewPresenter) {
        // #region Fields

        private _hydrationError: unknown = undefined;
        private _hydratingWhenReported: boolean | undefined = undefined;

        // #endregion

        // #region Properties

        public get hydrationError(): unknown {
            return this._hydrationError;
        }

        public get hydratingWhenReported(): boolean | undefined {
            return this._hydratingWhenReported;
        }

        // #endregion

        // #region Methods

        public override onHydrate(): HydrationOperation {
            return throwError(() => new Error('Hydration stream failed'));
        }

        public override onHydrationError(error: unknown): void {
            this._hydrationError = error;
            this._hydratingWhenReported = this.isHydrating();
        }

        // #endregion
    }

    async function flushMicrotasks(): Promise<void> {
        await Promise.resolve();
        await Promise.resolve();
    }

    describe('Hydratable presenter behavior', () => {
        it('hydrates before the presenter is initialized', () => {
            // Arrange
            const presenter = new EmptyHydrationPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const actual = presenter.isHydrating();

            // Assert
            expect(actual).toBe(true);
        });

        it('finishes an empty hydration only after the View could observe the state', async () => {
            // Arrange
            const presenter = new EmptyHydrationPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.isHydrating()).toBe(true);
            await flushMicrotasks();
            expect(presenter.isHydrating()).toBe(false);
        });

        it('keeps hydrating while the hydration stream has not completed', () => {
            // Arrange
            const presenter = new StreamHydrationPresenter(createFakeDestroyScope().destroyRef);
            presenter.initialize();

            // Act
            presenter.hydration.next();

            // Assert
            expect(presenter.isHydrating()).toBe(true);
        });

        it('leaves hydration when the hydration stream completes', () => {
            // Arrange
            const presenter = new StreamHydrationPresenter(createFakeDestroyScope().destroyRef);
            presenter.initialize();

            // Act
            presenter.hydration.complete();

            // Assert
            expect(presenter.isHydrating()).toBe(false);
        });

        it('leaves hydration when the hydration stream is torn down without completing', () => {
            // Arrange
            const presenter = new CancelledHydrationPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.isHydrating()).toBe(false);
        });

        it('leaves hydration when a hydration promise resolves', async () => {
            // Arrange
            const presenter = new PromiseHydrationPresenter(createFakeDestroyScope().destroyRef);
            presenter.initialize();

            // Act
            presenter.resolvers[0]?.();

            // Assert
            await flushMicrotasks();
            expect(presenter.isHydrating()).toBe(false);
        });

        it('ignores the completion of a superseded hydration', async () => {
            // Arrange
            const presenter = new PromiseHydrationPresenter(createFakeDestroyScope().destroyRef);
            presenter.initialize();
            presenter.initialize();

            // Act
            presenter.resolvers[0]?.();

            // Assert
            await flushMicrotasks();
            expect(presenter.isHydrating()).toBe(true);
        });

        it('leaves hydration and reports an error thrown while starting it', () => {
            // Arrange
            const presenter = new FailingHydrationPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.isHydrating()).toBe(false);
            expect(presenter.hydrationError).toEqual(new Error('Hydration failed'));
        });

        it('leaves hydration before it reports an error the hydration stream raised', () => {
            // Arrange
            const presenter = new ErroringStreamHydrationPresenter(
                createFakeDestroyScope().destroyRef,
            );

            // Act
            presenter.initialize();

            // Assert
            expect(presenter.hydrationError).toEqual(new Error('Hydration stream failed'));
            expect(presenter.hydratingWhenReported).toBe(false);
            expect(presenter.isHydrating()).toBe(false);
        });

        it('leaves hydration and reports a rejected hydration promise', async () => {
            // Arrange
            const presenter = new RejectingHydrationPresenter(createFakeDestroyScope().destroyRef);

            // Act
            presenter.initialize();

            // Assert
            await flushMicrotasks();
            expect(presenter.isHydrating()).toBe(false);
            expect(presenter.hydrationError).toEqual(new Error('Hydration rejected'));
        });

        it('leaves hydration when the presenter is disposed while it is still running', () => {
            // Arrange
            const presenter = new StreamHydrationPresenter(createFakeDestroyScope().destroyRef);
            presenter.initialize();

            // Act
            presenter.dispose();

            // Assert
            expect(presenter.isHydrating()).toBe(false);
            expect(presenter.disposed()).toBe(true);
        });

        it('rethrows a hydration error no presenter handled', () => {
            // Arrange
            const presenter = new EmptyHydrationPresenter(createFakeDestroyScope().destroyRef);
            const error = new Error('Unhandled');

            // Act
            const report = (): void => presenter.onHydrationError(error);

            // Assert
            expect(report).toThrow(error);
        });
    });
});

describe('PresenterBehaviorBase (parity with @pixel-brewery/ngpel-mvp)', () => {
    /** A destruction scope the spec drives by hand: it hands out a `DestroyRef` and replays its callbacks. */
    interface IFakeDestroyScope {
        readonly destroyRef: DestroyRef;
        destroy(): void;
    }

    /** Creates a destruction scope for a consumer constructed directly instead of through `TestBed`. */
    function createFakeDestroyScope(): IFakeDestroyScope {
        const callbacks: Array<() => void> = [];
        const destroyRef: DestroyRef = {
            destroyed: false,
            onDestroy: (callback: () => void): (() => void) => {
                callbacks.push(callback);

                return (): void => {
                    const index = callbacks.indexOf(callback);

                    if (index !== -1) {
                        callbacks.splice(index, 1);
                    }
                };
            },
        };

        return {
            destroyRef,
            destroy: (): void => {
                for (const callback of [...callbacks]) {
                    callback();
                }
            },
        };
    }

    interface IRefreshable {
        readonly refreshCount: Signal<number>;
        refresh(): void;
    }

    function Refreshable<T extends PresenterBehaviorBase>(
        base: T,
    ): PresenterBehaviorReturn<T, IRefreshable> {
        abstract class RefreshablePresenter extends base implements IRefreshable {
            // #region Fields

            private readonly _refreshCount: WritableSignal<number> = signal(0);

            // #endregion

            // #region Properties

            public get refreshCount(): Signal<number> {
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
            const presenter = new RefreshableOrderViewPresenter(
                createFakeDestroyScope().destroyRef,
            );

            // Act
            presenter.refresh();

            // Assert
            expect(presenter.refreshCount()).toBe(1);
            expect(presenter.isLoading()).toBe(false);
            expect(presenter.initialized()).toBe(false);
        });

        it('stacks a consumer behavior on top of a behavior ngpel ships', () => {
            // Arrange
            const presenter = new HydratingRefreshableOrderViewPresenter(
                createFakeDestroyScope().destroyRef,
            );

            // Act
            presenter.refresh();

            // Assert
            expect(presenter.refreshCount()).toBe(1);
            expect(presenter.isHydrating()).toBe(true);
        });

        it('does not add the behavior to a presenter it was never applied to', () => {
            // Arrange
            const presenter = new PlainOrderViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const actual = 'refresh' in presenter;

            // Assert
            expect(actual).toBe(false);
        });
    });
});

describe('DEFAULT_PAGE_SIZE (parity with @pixel-brewery/ngpel-mvp)', () => {
    /** A destruction scope the spec drives by hand: it hands out a `DestroyRef` and replays its callbacks. */
    interface IFakeDestroyScope {
        readonly destroyRef: DestroyRef;
        destroy(): void;
    }

    /** Creates a destruction scope for a consumer constructed directly instead of through `TestBed`. */
    function createFakeDestroyScope(): IFakeDestroyScope {
        const callbacks: Array<() => void> = [];
        const destroyRef: DestroyRef = {
            destroyed: false,
            onDestroy: (callback: () => void): (() => void) => {
                callbacks.push(callback);

                return (): void => {
                    const index = callbacks.indexOf(callback);

                    if (index !== -1) {
                        callbacks.splice(index, 1);
                    }
                };
            },
        };

        return {
            destroyRef,
            destroy: (): void => {
                for (const callback of [...callbacks]) {
                    callback();
                }
            },
        };
    }

    class DefaultPagedViewPresenter extends Pageable(ViewPresenter) {}

    class ConfiguredPagedViewPresenter extends Pageable(ViewPresenter, DEFAULT_PAGE_SIZE * 2) {}

    describe('DEFAULT_PAGE_SIZE', () => {
        it('names a bounded page a data query can request', () => {
            // Arrange
            const size: number = DEFAULT_PAGE_SIZE;

            // Act
            const actual = Number.isSafeInteger(size) && size > 0;

            // Assert
            expect(actual).toBe(true);
            expect(size).toBe(20);
        });

        it('is the page size a composition that configures none falls back to', () => {
            // Arrange
            const presenter = new DefaultPagedViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const actual = presenter.take();

            // Assert
            expect(actual).toBe(DEFAULT_PAGE_SIZE);
        });

        it('does not override the page size a composition configured itself', () => {
            // Arrange
            const presenter = new ConfiguredPagedViewPresenter(createFakeDestroyScope().destroyRef);

            // Act
            const actual = presenter.take();

            // Assert
            expect(actual).not.toBe(DEFAULT_PAGE_SIZE);
            expect(actual).toBe(40);
        });
    });
});

describe('pipe (parity with @pixel-brewery/ngpel-mvp)', () => {
    describe('signal pipe', () => {
        it('returns the source when no operators are supplied', () => {
            // Arrange
            const source = new SignalSubject(3);

            // Act
            const result = pipe<number, number>(source);

            // Assert
            expect(result).toBe(source);
        });

        it('composes projections across different value types in order', () => {
            // Arrange
            const source = new SignalSubject<number>();
            const result = pipe<number, string>(
                source,
                map((value: number): number => value * 2),
                map((value: number): string => `Result: ${value}`),
            );

            // Act
            source.next(3);

            // Assert
            expect(result.value).toBe('Result: 6');
            expect(source.value).toBe(3);
        });
    });
});

describe('map (parity with @pixel-brewery/ngpel-mvp)', () => {
    describe('signal map', () => {
        it('projects the current value while constructing the output', () => {
            // Arrange
            const source = new SignalSubject(3);

            // Act
            const result = map((value: number): string => String(value))(source);

            // Assert
            expect(result.value).toBe('3');
        });

        it('keeps the output empty until an uninitialized source emits', () => {
            // Arrange
            const source = new SignalSubject<number>();

            // Act
            const result = map((value: number): number => value * 2)(source);

            // Assert
            expect(result.value).toBeUndefined();
        });
    });
});
