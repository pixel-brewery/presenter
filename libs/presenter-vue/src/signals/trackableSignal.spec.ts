// #region Imports

import { describe, expect, it } from 'vitest';
import { computed } from 'vue';
import { vueReactivity } from '../reactivity/vueReactivity.js';
import { trackableSignal } from './trackableSignal.js';

// #endregion

describe('trackableSignal', () => {
    it('records writes and restores them through undo and redo with Vue-reactive gates', () => {
        const title = trackableSignal('draft');
        const canUndo = computed(() => title.canUndo());

        expect(canUndo.value).toBe(false);

        title.value.set('final');

        expect(canUndo.value).toBe(true);

        title.undo();

        expect(title.value()).toBe('draft');

        title.redo();

        expect(title.value()).toBe('final');
    });

    it('tracks an existing writable signal of the Vue reactivity in place', () => {
        const source = vueReactivity.signal(1);
        const tracked = trackableSignal(source);

        source.set(2);
        tracked.undo();

        expect(source()).toBe(1);
    });
});
