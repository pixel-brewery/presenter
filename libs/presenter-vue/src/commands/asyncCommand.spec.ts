// #region Imports

import { describe, expect, it } from 'vitest';
import { computed } from 'vue';
import { asyncCommand } from './asyncCommand.js';

// #endregion

describe('asyncCommand', () => {
    it('exposes a Vue-reactive execution state, balances the loading reference and blocks overlapping runs', async () => {
        let release: () => void = () => undefined;
        const transitions: Array<string> = [];
        const save = asyncCommand<void>(
            () =>
                new Promise<void>((resolve) => {
                    release = resolve;
                }),
            undefined,
            { enter: () => transitions.push('enter'), leave: () => transitions.push('leave') },
        );
        const busy = computed(() => save.isExecuting());

        save.execute();

        expect(busy.value).toBe(true);
        expect(save.canExecute()).toBe(false);

        release();
        await Promise.resolve();
        await Promise.resolve();

        expect(busy.value).toBe(false);
        expect(transitions).toEqual(['enter', 'leave']);
    });
});
