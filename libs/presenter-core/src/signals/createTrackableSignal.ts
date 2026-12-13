// #region Imports

import type { IReactivity } from '../reactivity/interfaces/IReactivity.js';
import type { WritableSignal } from '../reactivity/WritableSignal.js';
import type { ITrackableSignal } from './interfaces/ITrackableSignal.js';
import type { ITrackableSignalRecord } from './interfaces/ITrackableSignalRecord.js';
import type { TrackableSignalOptions } from './TrackableSignalOptions.js';

// #endregion

/**
 * Tracks writes to an existing signal or a new signal created from an initial value.
 *
 * @remarks
 * Adapters expose this as `trackableSignal(source, options)`. An existing writable signal keeps its
 * identity. Its own `set()` and `update()` methods are replaced with non-enumerable tracking methods;
 * the adapter's signal prototype is unchanged. Undo and redo restore snapshots without recording
 * another write. After `clear()`, the next write starts a new history from the then-current value.
 *
 * @public
 * @typeParam T - The signal value type.
 * @param reactivity - The reactivity that owns the history state.
 * @param source - The writable signal to wrap or its initial value.
 * @param options - History capacity (default `100`, at least `1`) and optional recording filter.
 * @returns The signal and its reactive history controls.
 */
export function createTrackableSignal<T>(
    reactivity: IReactivity,
    source: WritableSignal<T> | T,
    options?: TrackableSignalOptions<T>,
): ITrackableSignal<T> {
    const requestedCapacity = options?.capacity ?? 100;
    const capacity = Number.isFinite(requestedCapacity)
        ? Math.max(1, Math.floor(requestedCapacity))
        : 100;
    const signalSource: WritableSignal<T> = reactivity.isWritableSignal(source)
        ? source
        : reactivity.signal(source as T);
    const undoStack = reactivity.signal<Array<ITrackableSignalRecord<T>>>([
        { value: signalSource(), timestamp: Date.now() },
    ]);
    const redoStack = reactivity.signal<Array<ITrackableSignalRecord<T>>>([]);
    const originalSet = signalSource.set.bind(signalSource);

    const trackedSet = (newValue: T): void => {
        const recorded = undoStack();
        const previous = recorded.at(-1) ?? { value: signalSource(), timestamp: Date.now() };
        const shouldRecord =
            newValue !== previous.value &&
            (options?.shouldRecord?.(newValue, previous.value) ?? true);

        originalSet(newValue);

        if (shouldRecord) {
            const baseline = recorded.length === 0 ? [previous] : recorded;

            undoStack.set(
                [...baseline, { value: newValue, timestamp: Date.now() }].slice(-capacity),
            );
            redoStack.set([]);
        } else if (recorded.length === 0) {
            undoStack.set([previous]);
        }
    };

    const trackedUpdate = (update: (currentValue: T) => T): void => {
        trackedSet(update(signalSource()));
    };

    Object.defineProperties(signalSource, {
        set: { configurable: true, enumerable: false, value: trackedSet, writable: true },
        update: { configurable: true, enumerable: false, value: trackedUpdate, writable: true },
    });

    const undo = (): void => {
        const recorded = undoStack();
        const previous = recorded.at(-2);
        const current = recorded.at(-1);

        if (previous === undefined || current === undefined) {
            return;
        }

        originalSet(previous.value);
        undoStack.set(recorded.slice(0, -1));
        redoStack.set([current, ...redoStack()]);
    };

    const redo = (): void => {
        const undone = redoStack();
        const next = undone[0];

        if (next === undefined) {
            return;
        }

        originalSet(next.value);
        undoStack.set([...undoStack(), next]);
        redoStack.set(undone.slice(1));
    };

    const reset = (): void => {
        const current = undoStack().at(-1) ?? { value: signalSource(), timestamp: Date.now() };

        originalSet(current.value);
        undoStack.set([current]);
        redoStack.set([]);
    };

    const clear = (): void => {
        undoStack.set([]);
        redoStack.set([]);
    };

    return {
        value: signalSource,
        history: reactivity.computed(() => [...undoStack()]),
        canUndo: reactivity.computed(() => undoStack().length > 1),
        canRedo: reactivity.computed(() => redoStack().length > 0),
        undo,
        redo,
        reset,
        clear,
    };
}
