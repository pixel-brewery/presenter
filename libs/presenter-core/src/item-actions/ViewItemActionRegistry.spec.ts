// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { testReactivity } from '../reactivity/testReactivity.js';
import type { IViewItemAction } from './interfaces/IViewItemAction.js';
import { ViewItemActionRegistry } from './ViewItemActionRegistry.js';

// #endregion

/** Creates a complete, available action that a case can override field by field. */
function createAction(overrides: Partial<IViewItemAction> = {}): IViewItemAction {
    return {
        id: 'review',
        order: 100,
        labelKey: 'loc.review',
        iconName: 'box',
        isAvailable: testReactivity.signal(true),
        execute: vi.fn(),
        ...overrides,
    };
}

describe('ViewItemActionRegistry', () => {
    it('rejects duplicate action IDs', () => {
        // Arrange
        const action = createAction();

        // Act
        const create = (): ViewItemActionRegistry =>
            new ViewItemActionRegistry(testReactivity, [action, action]);

        // Assert
        expect(create).toThrow(/duplicate view item action/i);
    });

    it('rejects an incomplete action', () => {
        // Arrange
        const incomplete = {
            id: 'broken',
            order: 100,
            labelKey: 'loc.broken',
            iconName: 'box',
        } as unknown as IViewItemAction;

        // Act
        const create = (): ViewItemActionRegistry =>
            new ViewItemActionRegistry(testReactivity, [incomplete]);

        // Assert
        expect(create).toThrow(/invalid.*view item action/i);
    });

    it.each([
        ['a blank ID', { id: '  ' }],
        ['a blank label key', { labelKey: '' }],
        ['a blank icon name', { iconName: ' ' }],
        ['a non-finite order', { order: Number.NaN }],
        [
            'choices that are not a signal',
            { choices: [] as unknown as NonNullable<IViewItemAction['choices']> },
        ],
    ] satisfies Array<[string, Partial<IViewItemAction>]>)(
        'rejects an action with %s',
        (_case, overrides) => {
            // Arrange
            const action = createAction(overrides);

            // Act
            const create = (): ViewItemActionRegistry =>
                new ViewItemActionRegistry(testReactivity, [action]);

            // Assert
            expect(create).toThrow(/invalid.*view item action/i);
        },
    );

    it('names a missing contribution in its validation error', () => {
        // Arrange
        const missing = undefined as unknown as IViewItemAction;

        // Act
        const create = (): ViewItemActionRegistry =>
            new ViewItemActionRegistry(testReactivity, [missing]);

        // Assert
        expect(create).toThrow('Invalid or duplicate view item action: <missing>');
    });

    it('lists available actions by order and then by ID', () => {
        // Arrange
        const registry = new ViewItemActionRegistry(testReactivity, [
            createAction({ id: 'share', order: 100 }),
            createAction({ id: 'archive', order: 100 }),
            createAction({ id: 'export', order: 50 }),
        ]);

        // Act
        const actual = registry.available().map((action) => action.id);

        // Assert
        expect(actual).toEqual(['export', 'archive', 'share']);
    });

    it('follows the availability of each action', () => {
        // Arrange
        const isAvailable = testReactivity.signal(true);
        const registry = new ViewItemActionRegistry(testReactivity, [
            createAction({ isAvailable }),
        ]);
        expect(registry.available()).toHaveLength(1);

        // Act
        isAvailable.set(false);

        // Assert
        expect(registry.available()).toEqual([]);
    });

    it('resolves a registered action by ID regardless of its availability', () => {
        // Arrange
        const action = createAction({ isAvailable: testReactivity.signal(false) });
        const registry = new ViewItemActionRegistry(testReactivity, [action]);

        // Act
        const actual = registry.resolve('review');

        // Assert
        expect(actual).toBe(action);
        expect(registry.resolve('missing')).toBeUndefined();
    });
});
