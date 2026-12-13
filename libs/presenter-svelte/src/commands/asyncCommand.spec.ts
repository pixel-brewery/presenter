// #region Imports

import type { LoadingRef } from '@pixel-brewery/presenter-core';
import { asyncCommand } from './asyncCommand.js';

// #endregion

describe('asyncCommand', () => {
    it('blocks re-execution and balances the loading reference while running', async () => {
        let finish!: () => void;
        const execute = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
        const loadingRef: LoadingRef = { enter: vi.fn(), leave: vi.fn() };
        const load = asyncCommand(execute, undefined, loadingRef);

        load.execute(undefined);
        load.execute(undefined);
        const runningState = { isExecuting: load.isExecuting(), canExecute: load.canExecute() };
        finish();
        await vi.waitFor(() => expect(load.isExecuting()).toBe(false));

        expect(execute).toHaveBeenCalledTimes(1);
        expect(runningState).toEqual({ isExecuting: true, canExecute: false });
        expect(loadingRef.enter).toHaveBeenCalledTimes(1);
        expect(loadingRef.leave).toHaveBeenCalledTimes(1);
    });
});
