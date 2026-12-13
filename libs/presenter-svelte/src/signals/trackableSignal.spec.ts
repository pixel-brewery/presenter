// #region Imports

import { svelteReactivity } from '../reactivity/svelteReactivity.js';
import { trackableSignal } from './trackableSignal.js';

// #endregion

describe('trackableSignal', () => {
    it('tracks an existing Svelte signal in place', () => {
        const title = svelteReactivity.signal('a');
        const trackable = trackableSignal(title);

        title.set('b');
        trackable.undo();

        expect(trackable.value).toBe(title);
        expect(title()).toBe('a');
        expect(trackable.canRedo()).toBe(true);
    });

    it('creates a Svelte signal from an initial value', () => {
        const trackable = trackableSignal(1, { capacity: 2 });

        trackable.value.set(2);
        trackable.value.set(3);

        expect(svelteReactivity.isWritableSignal(trackable.value)).toBe(true);
        expect(trackable.history().map((record) => record.value)).toEqual([2, 3]);
    });
});
