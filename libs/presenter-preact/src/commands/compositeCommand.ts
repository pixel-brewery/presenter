// #region Imports

import {
    createCompositeCommand,
    type CompositeCommand,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';

// #endregion

/**
 * Creates a {@link CompositeCommand} whose queue and gate live in Preact signals.
 *
 * @public
 * @typeParam T - The parameter type passed to every child.
 * @param canExecute - Optional external gate; the composite additionally requires a non-empty queue whose children can all execute.
 * @returns A new composite command.
 */
export function compositeCommand<T = void>(
    canExecute?: ReadonlySignal<boolean>,
): CompositeCommand<T> {
    return createCompositeCommand<T>(preactReactivity, canExecute);
}
