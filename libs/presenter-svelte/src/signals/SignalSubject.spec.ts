// #region Imports

import { flushSync, mount, unmount } from 'svelte';
import SignalReader from '../reactivity/SignalReader.svelte';
import { SignalSubject } from './SignalSubject.js';

// #endregion

describe('SignalSubject', () => {
    it('replays the initial value and notifies subscribers', () => {
        const subject = new SignalSubject<string>('initial');
        const observer = vi.fn();

        const unsubscribe = subject.subscribe(observer);
        subject.next('next');
        unsubscribe();

        expect(observer.mock.calls).toEqual([['initial'], ['next']]);
    });

    it('exposes its latest value as a Svelte-tracked signal', () => {
        const subject = new SignalSubject<string>();
        const target = document.createElement('div');
        const component = mount(SignalReader, { target, props: { read: subject.asReadonly() } });

        flushSync();
        subject.next('emitted');
        flushSync();

        expect(target.querySelector('output')?.textContent).toBe('emitted');

        void unmount(component);
    });
});
