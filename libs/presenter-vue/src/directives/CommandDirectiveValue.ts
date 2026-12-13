// #region Imports

import type { CommandBindings } from '@pixel-brewery/presenter-browser';
import type { CommandDirectiveOptions } from './CommandDirectiveOptions.js';

// #endregion

/**
 * Value accepted by the {@link vCommand} directive: a plain event-to-command map such as
 * `{ click: save }`, or a map with options created by {@link commandOptions}. `null` and `undefined`
 * bind nothing.
 *
 * @public
 */
export type CommandDirectiveValue = CommandBindings | CommandDirectiveOptions | null | undefined;
