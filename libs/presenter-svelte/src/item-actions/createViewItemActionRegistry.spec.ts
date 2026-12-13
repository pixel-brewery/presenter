// #region Imports

import type { IViewItemAction } from '@pixel-brewery/presenter-core';
import { svelteReactivity } from '../reactivity/svelteReactivity.js';
import { createViewItemActionRegistry } from './createViewItemActionRegistry.js';

// #endregion

function createAction(id: string, order: number, isAvailable: () => boolean): IViewItemAction {
    return { id, order, labelKey: `${id}.label`, iconName: id, isAvailable, execute: vi.fn() };
}

describe('createViewItemActionRegistry', () => {
    it('re-evaluates the available actions when availability changes', () => {
        const shareAvailable = svelteReactivity.signal(false);
        const registry = createViewItemActionRegistry([
            createAction('share', 2, shareAvailable),
            createAction('copy', 1, () => true),
        ]);
        const before = registry.available().map((action) => action.id);

        shareAvailable.set(true);

        expect(before).toEqual(['copy']);
        expect(registry.available().map((action) => action.id)).toEqual(['copy', 'share']);
    });

    it('rejects duplicate action identifiers', () => {
        expect(() =>
            createViewItemActionRegistry([
                createAction('copy', 1, () => true),
                createAction('copy', 2, () => true),
            ]),
        ).toThrow('Invalid or duplicate view item action: copy');
    });
});
