// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { computed } from 'vue';
import { asyncAwaitCommand } from './asyncAwaitCommand.js';

// #endregion

describe('asyncAwaitCommand', () => {
    it('records the result and the error in Vue-reactive signals', async () => {
        const load = asyncAwaitCommand<number, number>((value) =>
            value < 0 ? Promise.reject(new Error('negative')) : Promise.resolve(value * 2),
        );
        const summary = computed(
            () => `${String(load.result())}/${load.error()?.message ?? 'none'}`,
        );

        load.execute(21);
        await vi.waitFor(() => expect(summary.value).toBe('42/none'));

        load.execute(-1);
        await vi.waitFor(() => expect(summary.value).toBe('null/negative'));
    });
});
