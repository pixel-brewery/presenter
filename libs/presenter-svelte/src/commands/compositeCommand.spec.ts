// #region Imports

import { svelteReactivity } from '../reactivity/svelteReactivity.js';
import { command } from './command.js';
import { compositeCommand } from './compositeCommand.js';

// #endregion

describe('compositeCommand', () => {
    it('executes its children only while every child can execute', () => {
        const first = vi.fn();
        const second = vi.fn();
        const secondAllowed = svelteReactivity.signal(false);
        const saveAll = compositeCommand<string>();

        saveAll.register(command(first));
        saveAll.register(command(second, secondAllowed));
        saveAll.execute('blocked');
        secondAllowed.set(true);
        saveAll.execute('saved');

        expect(saveAll.count()).toBe(2);
        expect(first).toHaveBeenCalledExactlyOnceWith('saved');
        expect(second).toHaveBeenCalledExactlyOnceWith('saved');
    });
});
