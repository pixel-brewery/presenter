// #region Imports

import type { Signal, WritableSignal } from '@angular/core';
import type { ISignalKind } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Maps the portable signal aliases of `@pixel-brewery/presenter-core` to Angular's signal types.
 *
 * @remarks
 * Importing `@pixel-brewery/presenter-angular` registers this kind through module augmentation, so
 * every portable contract (`Command.canExecute`, `IViewPresenter.isLoading`, behavior gates) exposes
 * Angular's `Signal` and `WritableSignal`. Applications keep passing presenter state to Angular APIs
 * unchanged. Only one adapter may register a signal kind per TypeScript program.
 *
 * @public
 */
export interface IAngularSignalKind extends ISignalKind {
    // #region Properties

    /**
     * Angular's read-only signal for the applied value type.
     *
     * @public
     * @readonly
     */
    readonly readonlySignal: Signal<this['value']>;

    /**
     * Angular's writable signal for the applied value type.
     *
     * @public
     * @readonly
     */
    readonly writableSignal: WritableSignal<this['value']>;

    // #endregion
}
