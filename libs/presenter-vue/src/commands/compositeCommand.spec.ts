// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { computed } from 'vue';
import { vueReactivity } from '../reactivity/vueReactivity.js';
import { command } from './command.js';
import { compositeCommand } from './compositeCommand.js';

// #endregion

describe('compositeCommand', () => {
    it('executes its registered commands and follows their gates reactively', () => {
        const childGate = vueReactivity.signal(true);
        const first = vi.fn();
        const second = vi.fn();
        const saveAll = compositeCommand<string>();
        const count = computed(() => saveAll.count());

        saveAll.register(command<string>(first, childGate));
        saveAll.register(command<string>(second));
        saveAll.execute('draft');

        expect(count.value).toBe(2);
        expect(first).toHaveBeenCalledWith('draft');
        expect(second).toHaveBeenCalledWith('draft');

        childGate.set(false);

        expect(saveAll.canExecute()).toBe(false);
    });
});
