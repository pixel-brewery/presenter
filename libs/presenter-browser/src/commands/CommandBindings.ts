// #region Imports

import type { Command } from '@pixel-brewery/presenter-core';

// #endregion

/**
 * Event-to-command map of a host element, for example `{ click: save, revealed: reveal }`.
 *
 * @public
 */
export type CommandBindings = Readonly<Record<string, Command<unknown>>>;
