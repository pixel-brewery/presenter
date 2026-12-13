// #region Imports

import type { IViewItemAction } from '@pixel-brewery/presenter-core';
import { describe, expect, it } from 'vitest';
import { computed } from 'vue';
import { vueReactivity } from '../reactivity/vueReactivity.js';
import { createViewItemActionRegistry } from './createViewItemActionRegistry.js';

// #endregion

/**
 * Creates a valid action whose availability the spec controls.
 */
function createAction(id: string, order: number, isAvailable: () => boolean): IViewItemAction {
    return {
        id,
        order,
        labelKey: `actions.${id}`,
        iconName: id,
        isAvailable,
        execute: (): void => undefined,
    };
}

describe('createViewItemActionRegistry', () => {
    it('derives the available actions in menu order on the Vue reactivity', () => {
        const canArchive = vueReactivity.signal(false);
        const registry = createViewItemActionRegistry([
            createAction('archive', 1, canArchive),
            createAction('copy', 2, () => true),
        ]);
        const ids = computed(() => registry.available().map((action) => action.id));

        expect(ids.value).toEqual(['copy']);

        canArchive.set(true);

        expect(ids.value).toEqual(['archive', 'copy']);
        expect(registry.resolve('copy')?.order).toBe(2);
    });

    it('rejects duplicate action identifiers', () => {
        expect(() =>
            createViewItemActionRegistry([
                createAction('copy', 1, () => true),
                createAction('copy', 2, () => true),
            ]),
        ).toThrowError('Invalid or duplicate view item action: copy');
    });
});
