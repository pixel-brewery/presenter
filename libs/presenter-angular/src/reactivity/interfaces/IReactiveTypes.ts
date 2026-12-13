// #region Imports

import type { IAngularSignalKind } from './IAngularSignalKind.js';

// #endregion

declare module '@pixel-brewery/presenter-core' {
    /**
     * Registers Angular's signal types as the active adapter's signal kind.
     *
     * @public
     */
    interface IReactiveTypes {
        /**
         * The Angular signal kind.
         *
         * @public
         * @readonly
         */
        readonly signalKind: IAngularSignalKind;
    }
}
