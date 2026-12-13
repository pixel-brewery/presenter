// #region Imports

import { createTrackableSignal } from '@pixel-brewery/presenter-core';
import { describe, expect, it, vi } from 'vitest';
import { computed, effectScope, nextTick, ref, watchEffect } from 'vue';
import { vueReactivity } from './vueReactivity.js';

// #endregion

describe('vueReactivity', () => {
    describe('signal', () => {
        it('reads the initial value and replaces it through set and update', () => {
            const count = vueReactivity.signal(1);

            count.set(2);
            count.update((value) => value * 10);

            expect(count()).toBe(20);
        });

        it('exposes a read-only view that follows the writable signal', () => {
            const count = vueReactivity.signal(1);
            const readonly = count.asReadonly();

            count.set(5);

            expect(readonly()).toBe(5);
            expect('set' in readonly).toBe(false);
            expect(count.asReadonly()).toBe(readonly);
        });

        it('stores objects as-is instead of converting them to reactive proxies', () => {
            const model = { name: 'order' };
            const existingRef = ref(1);

            expect(vueReactivity.signal(model)()).toBe(model);
            expect(vueReactivity.signal(existingRef)()).toBe(existingRef);
        });

        it('notifies Vue effects on change and skips writes that are Object.is-equal', async () => {
            const value = vueReactivity.signal<number>(Number.NaN);
            const runs = vi.fn();
            const scope = effectScope();

            scope.run(() => watchEffect(() => runs(value()), { flush: 'sync' }));
            value.set(Number.NaN);
            value.update((current) => current);
            value.set(0);
            value.set(-0);
            await nextTick();
            scope.stop();

            expect(runs.mock.calls).toEqual([[Number.NaN], [0], [-0]]);
        });

        it('does not track the signal it writes inside an effect', () => {
            const source = vueReactivity.signal(1);
            const mirror = vueReactivity.signal(0);
            const runs = vi.fn();
            const scope = effectScope();

            scope.run(() =>
                watchEffect(
                    () => {
                        runs();
                        mirror.update((current) => current + source());
                    },
                    { flush: 'sync' },
                ),
            );
            mirror.set(100);
            scope.stop();

            expect(runs).toHaveBeenCalledTimes(1);
        });

        it('keeps set, update and asReadonly configurable so createTrackableSignal can decorate them', () => {
            const value = vueReactivity.signal('a');
            const trackable = createTrackableSignal(vueReactivity, value);

            value.set('b');
            value.update((current) => `${current}c`);
            trackable.undo();

            expect(value()).toBe('b');
            expect(trackable.canRedo()).toBe(true);
        });
    });

    describe('computed', () => {
        it('evaluates lazily and only when a dependency changed', () => {
            const source = vueReactivity.signal(2);
            const computation = vi.fn(() => source() * 2);
            const doubled = vueReactivity.computed(computation);

            expect(computation).not.toHaveBeenCalled();
            expect(doubled()).toBe(4);
            expect(doubled()).toBe(4);
            expect(computation).toHaveBeenCalledTimes(1);

            source.set(3);

            expect(doubled()).toBe(6);
            expect(computation).toHaveBeenCalledTimes(2);
        });

        it('is tracked by native Vue computed and stops propagating Object.is-equal results', () => {
            const source = vueReactivity.signal(1);
            const parity = vueReactivity.computed(() => source() % 2);
            const downstream = vi.fn(() => parity());
            const native = computed(downstream);

            expect(native.value).toBe(1);

            source.set(3);

            expect(native.value).toBe(1);
            expect(downstream).toHaveBeenCalledTimes(1);

            source.set(4);

            expect(native.value).toBe(0);
        });
    });

    describe('isWritableSignal', () => {
        it('recognizes only writable signals of this reactivity', () => {
            const writable = vueReactivity.signal(1);

            expect(vueReactivity.isWritableSignal(writable)).toBe(true);
            expect(vueReactivity.isWritableSignal<unknown>(writable.asReadonly())).toBe(false);
            expect(vueReactivity.isWritableSignal<unknown>(vueReactivity.computed(() => 1))).toBe(
                false,
            );
            expect(vueReactivity.isWritableSignal<unknown>(() => 1)).toBe(false);
            expect(vueReactivity.isWritableSignal<unknown>(1)).toBe(false);
        });
    });
});
