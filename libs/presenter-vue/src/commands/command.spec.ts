// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { computed } from 'vue';
import { vueReactivity } from '../reactivity/vueReactivity.js';
import { command } from './command.js';

// #endregion

describe('command', () => {
    it('executes only while its Vue-reactive gate is open', () => {
        const isEnabled = vueReactivity.signal(false);
        const handler = vi.fn();
        const select = command<string>(handler, isEnabled);
        const label = computed(() => (select.canExecute() ? 'ready' : 'blocked'));

        select.execute('ignored');

        expect(label.value).toBe('blocked');

        isEnabled.set(true);
        select.execute('order-1');

        expect(label.value).toBe('ready');
        expect(handler.mock.calls).toEqual([['order-1']]);
    });
});
