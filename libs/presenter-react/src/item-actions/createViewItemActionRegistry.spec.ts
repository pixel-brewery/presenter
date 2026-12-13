// #region Imports

import type { IViewItemAction } from '@pixel-brewery/presenter-core';
import { preactReactivity } from '@pixel-brewery/presenter-signals';
import { effect } from '@preact/signals-core';
import { describe, expect, it } from 'vitest';
import { createViewItemActionRegistry } from './createViewItemActionRegistry.js';

// #endregion

function createAction(id: string, order: number, isAvailable: () => boolean): IViewItemAction {
    return {
        id,
        order,
        labelKey: `${id}.label`,
        iconName: id,
        isAvailable,
        execute: () => undefined,
    };
}

describe('createViewItemActionRegistry', () => {
    it('derives the available actions in menu order as a Preact-tracked signal', () => {
        // Arrange
        const canArchive = preactReactivity.signal(false);
        const registry = createViewItemActionRegistry([
            createAction('share', 2, () => true),
            createAction('archive', 1, canArchive.asReadonly()),
        ]);
        const observed: Array<ReadonlyArray<string>> = [];
        const stop = effect(() => {
            observed.push(registry.available().map((action) => action.id));
        });

        // Act
        canArchive.set(true);
        stop();

        // Assert
        expect(observed).toEqual([['share'], ['archive', 'share']]);
    });

    it('rejects duplicate action identifiers', () => {
        // Act
        const create = (): unknown =>
            createViewItemActionRegistry([
                createAction('share', 1, () => true),
                createAction('share', 2, () => true),
            ]);

        // Assert
        expect(create).toThrow('Invalid or duplicate view item action: share');
    });
});
