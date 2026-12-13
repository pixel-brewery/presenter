// #region Imports

import type { Signal } from '@angular/core';
import { type CompositeCommand, createCompositeCommand } from '@pixel-brewery/presenter-core';
import { angularReactivity } from '../reactivity/angularReactivity.js';

// #endregion

/**
 * Creates a {@link CompositeCommand} on Angular signals.
 *
 * @public
 * @typeParam T - The parameter type passed to every child.
 * @param canExecute - Optional external gate; the composite additionally requires a non-empty queue whose children can all execute.
 * @returns A new composite command.
 */
export function compositeCommand<T = void>(canExecute?: Signal<boolean>): CompositeCommand<T> {
    return createCompositeCommand<T>(angularReactivity, canExecute);
}
