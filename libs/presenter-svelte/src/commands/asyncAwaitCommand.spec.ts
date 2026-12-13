// #region Imports

import { asyncAwaitCommand } from './asyncAwaitCommand.js';

// #endregion

describe('asyncAwaitCommand', () => {
    it('records the result of a successful execution', async () => {
        const load = asyncAwaitCommand<number, string>(async (id) => `order-${id}`);

        load.execute(7);

        await vi.waitFor(() => expect(load.result()).toBe('order-7'));
        expect(load.error()).toBeNull();
    });

    it('records the error of a failed execution', async () => {
        const load = asyncAwaitCommand<void, string>(() => Promise.reject(new Error('offline')));

        load.execute();

        await vi.waitFor(() => expect(load.error()?.message).toBe('offline'));
        expect(load.result()).toBeNull();
    });
});
