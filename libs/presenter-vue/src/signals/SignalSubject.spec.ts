// #region Imports

import { map } from '@pixel-brewery/presenter-core';
import { describe, expect, it, vi } from 'vitest';
import { computed } from 'vue';
import { SignalSubject } from './SignalSubject.js';

// #endregion

describe('SignalSubject', () => {
    it('replays its initial value and exposes its latest value as a Vue-reactive signal', () => {
        const subject = new SignalSubject<number>(1);
        const observer = vi.fn();
        const latest = subject.asReadonly();
        const doubled = computed(() => (latest() ?? 0) * 2);

        subject.subscribe(observer);
        subject.next(4);

        expect(observer.mock.calls).toEqual([[1], [4]]);
        expect(doubled.value).toBe(8);
    });

    it('derives piped subjects on the same reactivity', () => {
        const subject = new SignalSubject<number>();
        const labels = subject.pipe<string>(map((value: number) => `#${value}`));
        const latest = computed(() => labels.asReadonly()());

        expect(latest.value).toBeUndefined();

        subject.next(7);

        expect(latest.value).toBe('#7');
    });
});
