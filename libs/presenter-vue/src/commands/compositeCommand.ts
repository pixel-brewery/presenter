// #region Imports

import {
    createCompositeCommand,
    type CompositeCommand,
    type ReadonlySignal,
} from '@pixel-brewery/presenter-core';
import { vueReactivity } from '../reactivity/vueReactivity.js';

// #endregion

/**
 * Creates a {@link CompositeCommand} that executes its registered commands together and whose gate
 * is Vue-reactive.
 *
 * @public
 * @typeParam T - The parameter type shared by the registered commands.
 * @param canExecute - Optional signal gating execution in addition to the registered commands' gates.
 * @returns A new composite command without registered commands.
 */
export function compositeCommand<T = void>(
    canExecute?: ReadonlySignal<boolean>,
): CompositeCommand<T> {
    return createCompositeCommand<T>(vueReactivity, canExecute);
}
