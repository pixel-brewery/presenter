// #region Imports

import { isObservable, Observable, Subscription } from 'rxjs';
import type { IReactivity } from '../../reactivity/interfaces/IReactivity.js';
import type { ReadonlySignal } from '../../reactivity/ReadonlySignal.js';
import type { WritableSignal } from '../../reactivity/WritableSignal.js';
import type { AbortRef } from '../../refs/AbortRef.js';
import type { LoadingRef } from '../../refs/LoadingRef.js';
import type { IViewPresenter } from '../interfaces/IViewPresenter.js';

// #endregion

/**
 * Signal-based presentation state owned by a View, independent of any UI framework.
 *
 * @remarks
 * The presenter creates its state through the {@link IReactivity} port it receives, so the signals
 * are native to the adapter that constructs it. Each adapter's `ViewPresenter` binds its reactivity and
 * the framework's destruction scope; the scope calls {@link disposeViewPresenter} so the presenter
 * releases its tracked subscriptions and aborts its in-flight work even when no View disposed it.
 * Loading is counted, not flagged: `withLoading` balances one enter against one leave, and an
 * Observable only counts while something is subscribed to it.
 *
 * @public
 * @abstract
 *
 * @example
 * ```typescript
 * class OrderViewPresenter extends ViewPresenter {}
 * ```
 */
export abstract class ViewPresenter implements IViewPresenter {
    // #region Fields

    private readonly _initialized: WritableSignal<boolean>;
    private readonly _disposed: WritableSignal<boolean>;
    private readonly _activeOperations: WritableSignal<number>;
    private readonly _isLoading: ReadonlySignal<boolean>;
    private readonly _reactivity: IReactivity;
    private readonly _subscriptions: Subscription;
    private readonly _abortController: AbortController;
    private readonly _abortRef: AbortRef;
    private readonly _loadingRef: LoadingRef;
    private _disposing = false;

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `ViewPresenter` class.
     *
     * @public
     * @param reactivity - The reactivity that owns the presenter state and its behaviors' state.
     */
    public constructor(reactivity: IReactivity) {
        this._reactivity = reactivity;
        this._initialized = reactivity.signal(false);
        this._disposed = reactivity.signal(false);
        this._activeOperations = reactivity.signal(0);
        this._isLoading = reactivity.computed(() => this._activeOperations() > 0);
        this._subscriptions = new Subscription();
        this._abortController = new AbortController();
        this._abortRef = {
            signal: this._abortController.signal,
            abort: (): void => {
                if (!this._abortController.signal.aborted) {
                    this._abortController.abort();
                }
            },
        };
        this._loadingRef = {
            enter: (): void => this.setLoading(true),
            leave: (): void => this.setLoading(false),
        };
    }

    // #endregion

    // #region Properties

    /**
     * @inheritdoc
     *
     * @public
     * @readonly
     */
    public get disposed(): ReadonlySignal<boolean> {
        return this._disposed.asReadonly();
    }

    /**
     * @inheritdoc
     *
     * @public
     * @readonly
     */
    public get initialized(): ReadonlySignal<boolean> {
        return this._initialized.asReadonly();
    }

    /**
     * @inheritdoc
     *
     * @public
     * @readonly
     */
    public get isLoading(): ReadonlySignal<boolean> {
        return this._isLoading;
    }

    /**
     * Loading reference handed to asynchronous commands so their runtime feeds `isLoading`, as in
     * `asyncCommand(() => this.save(), undefined, this.loadingRef)`.
     *
     * @protected
     * @readonly
     */
    protected get loadingRef(): LoadingRef {
        return this._loadingRef;
    }

    /**
     * Cancellation reference for presenter-owned asynchronous work; aborted on disposal.
     *
     * @protected
     * @readonly
     */
    protected get abortRef(): AbortRef {
        return this._abortRef;
    }

    /**
     * Reactivity the presenter was constructed with; behaviors create their state through it.
     *
     * @protected
     * @readonly
     */
    protected get reactivity(): IReactivity {
        return this._reactivity;
    }

    // #endregion

    // #region Methods

    /**
     * Marks the presenter as initialized. Override to load the data the View binds to and call
     * `super.initialize()` first.
     *
     * @public
     * @virtual
     */
    public initialize(): void {
        if (!this._initialized()) {
            this._initialized.set(true);
        }
    }

    /**
     * Aborts in-flight work, unsubscribes every tracked subscription and marks the presenter as
     * disposed. Repeated calls are ignored.
     *
     * @public
     * @virtual
     */
    public dispose(): void {
        if (this._disposing) {
            return;
        }

        this._disposing = true;

        try {
            this._abortRef.abort();
            this._subscriptions.unsubscribe();
        } finally {
            this._disposed.set(true);
        }
    }

    /**
     * Balances the loading counter for work managed directly by a presenter subclass.
     *
     * @protected
     * @param value - Whether an operation starts (`true`) or finishes (`false`).
     */
    protected loading(value: boolean): void {
        this.setLoading(value);
    }

    /**
     * Balances the loading state around an operation.
     *
     * @remarks
     * A `Subscription` counts from the moment it is handed over until it closes or is unsubscribed
     * and is released on disposal. An `Observable` is wrapped so every attached subscriber counts
     * separately and is released on disposal. A factory is invoked immediately; its `Observable` result
     * is wrapped, any other result is adopted as a promise that counts until it settles.
     *
     * @protected
     * @param operation - The subscription to track.
     * @returns The same subscription, counted until it closes.
     */
    protected withLoading(operation: Subscription): Subscription;
    /**
     * Counts every subscriber of an observable as loading until its subscription ends.
     *
     * @protected
     * @param operation - The observable to track.
     * @returns The tracked observable.
     */
    protected withLoading<T>(operation: Observable<T>): Observable<T>;
    /**
     * Invokes an observable factory and counts every subscriber of its result as loading.
     *
     * @protected
     * @param operation - The factory that creates the observable.
     * @returns The tracked observable.
     */
    protected withLoading<T>(operation: () => Observable<T>): Observable<T>;
    /**
     * Invokes a factory and counts it as loading until its result settles.
     *
     * @protected
     * @param operation - The factory whose result is awaited.
     * @returns A promise of the factory's result.
     */
    protected withLoading<T>(operation: () => Promise<T> | T): Promise<T>;
    /**
     * Dispatches to the tracking strategy that matches the operation.
     *
     * @protected
     * @param operation - The subscription, observable or factory to track.
     * @returns The tracked operation.
     */
    protected withLoading<T>(
        operation: Subscription | Observable<T> | (() => Promise<T> | Observable<T> | T),
    ): Subscription | Promise<T> | Observable<T> {
        if (operation instanceof Subscription) {
            return this.trackSubscription(operation);
        }

        if (isObservable(operation)) {
            return this.trackObservable(operation);
        }

        const result = operation();

        if (isObservable(result)) {
            return this.trackObservable(result);
        }

        this.setLoading(true);

        return Promise.resolve(result).finally(() => this.setLoading(false));
    }

    /**
     * Adjusts the active-operation counter that backs `isLoading`, clamped at zero so an
     * unbalanced leave cannot make a later enter invisible.
     */
    private setLoading(value: boolean): void {
        this._activeOperations.update((count) => Math.max(0, count + (value ? 1 : -1)));
    }

    /**
     * Wraps an observable so the loading state is entered on subscribe and left on teardown.
     */
    private trackObservable<T>(operation: Observable<T>): Observable<T> {
        return new Observable<T>((subscriber) => {
            this.trackSubscription(subscriber);

            if (!subscriber.closed) {
                operation.subscribe(subscriber);
            }
        });
    }

    /**
     * Tracks a subscription without replacing its `unsubscribe`, so the caller keeps the instance
     * it created.
     */
    private trackSubscription(subscription: Subscription): Subscription {
        this.setLoading(true);
        subscription.add(() => this.setLoading(false));
        this._subscriptions.add(subscription);

        return subscription;
    }

    // #endregion
}
