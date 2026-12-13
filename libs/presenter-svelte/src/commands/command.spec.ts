// #region Imports

import { svelteReactivity } from '../reactivity/svelteReactivity.js';
import { command } from './command.js';

// #endregion

describe('command', () => {
    it('executes only while its gate allows it', () => {
        const execute = vi.fn();
        const allowed = svelteReactivity.signal(false);
        const save = command<string>(execute, allowed);

        save.execute('blocked');
        allowed.set(true);
        save.execute('saved');

        expect(execute).toHaveBeenCalledExactlyOnceWith('saved');
        expect(save.canExecute()).toBe(true);
    });
});
