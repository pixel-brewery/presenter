// #region Imports

import { createTrackableSignal } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { effect } from '@preact/signals-core';
import { flushSync, mount, tick, unmount } from 'svelte';
import SignalReader from './SignalReader.svelte';
import { svelteReactivity } from './svelteReactivity.js';

// #endregion

function render(
    read: () => unknown,
    onRead?: (value: unknown) => void,
): { readonly target: HTMLElement; readonly destroy: () => void } {
    const target = document.createElement('div');
    const component = mount(SignalReader, { target, props: { read, onRead } });

    flushSync();

    return {
        target,
        destroy: (): void => {
            void unmount(component);
        },
    };
}

function output(target: HTMLElement, name: string): string | null {
    return target.querySelector(`output[name="${name}"]`)?.textContent ?? null;
}

describe('svelteReactivity', () => {
    describe('signal semantics', () => {
        it('reads, sets and updates a writable signal', () => {
            const count = svelteReactivity.signal(1);

            count.set(2);
            count.update((value) => value * 10);

            expect(count()).toBe(20);
        });

        it('does not notify dependents for an identical value', () => {
            const value = svelteReactivity.signal(Number.NaN);
            const runs = vi.fn();
            const stop = effect(() => {
                runs(value());
            });

            value.set(Number.NaN);
            value.update(() => Number.NaN);
            value.set(1);
            stop();

            expect(runs).toHaveBeenCalledTimes(2);
        });

        it('exposes configurable, writable, non-enumerable own write members', () => {
            const value = svelteReactivity.signal('a');

            for (const member of ['set', 'update', 'asReadonly']) {
                expect(Object.getOwnPropertyDescriptor(value, member)).toMatchObject({
                    configurable: true,
                    enumerable: false,
                    writable: true,
                });
            }

            expect(Object.keys(value)).toEqual([]);
        });

        it('returns a read-only view that follows the writable signal', () => {
            const value = svelteReactivity.signal('a');
            const readonly = value.asReadonly();

            value.set('b');

            expect(readonly()).toBe('b');
            expect('set' in readonly).toBe(false);
        });

        it('evaluates computed signals lazily and recomputes after a dependency changes', () => {
            const base = svelteReactivity.signal(2);
            const computation = vi.fn(() => base() * 2);
            const doubled = svelteReactivity.computed(computation);

            expect(computation).not.toHaveBeenCalled();
            expect(doubled()).toBe(4);

            base.set(5);

            expect(doubled()).toBe(10);
            expect(computation).toHaveBeenCalledTimes(2);
        });

        it('recognizes only its own writable signals', () => {
            const value = svelteReactivity.signal(1);

            expect(svelteReactivity.isWritableSignal<unknown>(value)).toBe(true);
            expect(svelteReactivity.isWritableSignal<unknown>(value.asReadonly())).toBe(false);
            expect(
                svelteReactivity.isWritableSignal<unknown>(svelteReactivity.computed(() => 1)),
            ).toBe(false);
            expect(svelteReactivity.isWritableSignal<unknown>(preactReactivity.signal(1))).toBe(
                false,
            );
            expect(svelteReactivity.isWritableSignal<unknown>(() => 1)).toBe(false);
            expect(svelteReactivity.isWritableSignal<unknown>(1)).toBe(false);
        });
    });

    describe('createTrackableSignal compatibility', () => {
        it('records writes to an existing signal without replacing it', () => {
            const value = svelteReactivity.signal('draft');
            const trackable = createTrackableSignal(svelteReactivity, value);

            value.set('edited');
            value.update((current) => `${current}!`);

            expect(trackable.value).toBe(value);
            expect(trackable.history().map((record) => record.value)).toEqual([
                'draft',
                'edited',
                'edited!',
            ]);

            trackable.undo();

            expect(value()).toBe('edited');
            expect(trackable.canRedo()).toBe(true);
        });

        it('keeps the tracked signal observable by Svelte', () => {
            const trackable = createTrackableSignal(svelteReactivity, 'a');
            const view = render(() => `${trackable.value()}:${trackable.canUndo()}`);

            trackable.value.set('b');
            flushSync();

            expect(output(view.target, 'value')).toBe('b:true');

            view.destroy();
        });
    });

    describe('Svelte integration', () => {
        it('updates markup, $derived and $effect when a signal changes', () => {
            const value = svelteReactivity.signal('idle');
            const onRead = vi.fn();
            const view = render(value, onRead);

            value.set('busy');
            flushSync();

            expect(output(view.target, 'value')).toBe('busy');
            expect(output(view.target, 'derived')).toBe('BUSY');
            expect(onRead.mock.calls).toEqual([['idle'], ['busy']]);

            view.destroy();
        });

        it('updates markup when a computed signal changes through its dependencies', () => {
            const operations = svelteReactivity.signal(0);
            const isLoading = svelteReactivity.computed(() => operations() > 0);
            const view = render(isLoading);

            operations.update((count) => count + 1);
            flushSync();

            expect(output(view.target, 'value')).toBe('true');

            view.destroy();
        });

        it('stops observing a signal after its last Svelte reader was destroyed', async () => {
            const base = svelteReactivity.signal(1);
            const computation = vi.fn(() => base() + 1);
            const derived = svelteReactivity.computed(computation);
            const view = render(derived);

            base.set(2);
            expect(computation).toHaveBeenCalledTimes(2);

            view.destroy();
            await tick();
            await Promise.resolve();
            base.set(3);

            expect(computation).toHaveBeenCalledTimes(2);
            expect(derived()).toBe(4);
        });
    });
});
