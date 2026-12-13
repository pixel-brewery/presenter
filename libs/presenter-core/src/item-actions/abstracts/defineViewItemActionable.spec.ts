// #region Imports

import { describe, expect, it, vi } from 'vitest';
import { defineMentionable } from '../../behaviors/abstracts/defineMentionable.js';
import type { IViewMentionSource } from '../../mentions/interfaces/IViewMentionSource.js';
import { ViewPresenter } from '../../presenters/abstracts/ViewPresenter.js';
import { testReactivity } from '../../reactivity/testReactivity.js';
import type { IViewItemAction } from '../interfaces/IViewItemAction.js';
import type { IViewItemActionRegistry } from '../interfaces/IViewItemActionRegistry.js';
import { ViewItemActionRegistry } from '../ViewItemActionRegistry.js';
import { defineViewItemActionable } from './defineViewItemActionable.js';

// #endregion

/** The action registry the next constructed presenter resolves; each case arranges its own. */
let activeRegistry: IViewItemActionRegistry = new ViewItemActionRegistry(testReactivity, []);

/** The error handler the next constructed presenter resolves; each case arranges its own. */
let activeErrorHandler: (error: unknown) => void = vi.fn();

const Mentionable = defineMentionable(() => ({
    activeViewKey: null,
    register: () => vi.fn(),
    items: () => [],
}));

const ViewItemActionable = defineViewItemActionable(
    () => activeRegistry,
    () => activeErrorHandler,
);

class ItemPresenterStub extends ViewItemActionable(Mentionable(ViewPresenter)) {
    // #region Methods

    public override getViewMentionSource(): IViewMentionSource {
        return {
            viewKey: 'items',
            routePrefix: '/items',
            items: () => [
                {
                    resourceType: 'item',
                    resourceId: '42',
                    label: 'Item 42',
                    icon: 'box',
                    descriptionKey: 'loc.items',
                },
            ],
        };
    }

    // #endregion
}

describe('ViewItemActionable', () => {
    it('invokes a dynamically registered feature action for only the selected live item', async () => {
        // Arrange
        const execute = vi.fn().mockResolvedValue(undefined);
        const open = vi.fn();
        const prefetch = vi.fn();
        const isAvailable = testReactivity.signal(true);
        const action: IViewItemAction = {
            id: 'review',
            order: 100,
            labelKey: 'loc.review',
            iconName: 'box',
            isAvailable,
            choices: testReactivity.signal([{ id: 'team' }, { id: 'blocked', disabled: true }]),
            open,
            prefetch,
            execute,
        };
        const earlier: IViewItemAction = {
            id: 'export',
            order: 50,
            labelKey: 'loc.export',
            iconName: 'arrowDown',
            isAvailable: testReactivity.signal(true),
            execute: vi.fn(),
        };
        activeRegistry = new ViewItemActionRegistry(testReactivity, [action, earlier]);
        activeErrorHandler = vi.fn();
        const presenter = new ItemPresenterStub(testReactivity);
        presenter.initialize();
        expect(presenter.viewItemActions().map((item) => item.id)).toEqual(['export', 'review']);
        expect(prefetch).toHaveBeenCalledOnce();

        // Act
        presenter.openViewItemActionCommand.execute('review');
        presenter.executeViewItemActionCommand.execute({
            resourceId: '42',
            actionId: 'review',
            choiceId: 'team',
        });

        // Assert
        await vi.waitFor(() =>
            expect(execute).toHaveBeenCalledWith(
                expect.objectContaining({ resourceId: '42' }),
                'team',
            ),
        );
        await vi.waitFor(() =>
            expect(presenter.executeViewItemActionCommand.isExecuting()).toBe(false),
        );
        expect(open).toHaveBeenCalledOnce();

        presenter.executeViewItemActionCommand.execute({
            resourceId: 'missing',
            actionId: 'review',
            choiceId: 'team',
        });
        await vi.waitFor(() =>
            expect(presenter.executeViewItemActionCommand.isExecuting()).toBe(false),
        );
        presenter.executeViewItemActionCommand.execute({
            resourceId: '42',
            actionId: 'review',
            choiceId: 'blocked',
        });
        await vi.waitFor(() =>
            expect(presenter.executeViewItemActionCommand.isExecuting()).toBe(false),
        );
        expect(execute).toHaveBeenCalledOnce();
        isAvailable.set(false);
        expect(presenter.viewItemActions().map((item) => item.id)).toEqual(['export']);
        presenter.dispose();
    });

    it('hides unavailable contributions', () => {
        // Arrange
        const unavailable: IViewItemAction = {
            id: 'review',
            order: 100,
            labelKey: 'loc.review',
            iconName: 'box',
            isAvailable: testReactivity.signal(false),
            execute: vi.fn(),
        };
        activeRegistry = new ViewItemActionRegistry(testReactivity, [unavailable]);
        activeErrorHandler = vi.fn();
        const presenter = new ItemPresenterStub(testReactivity);
        presenter.initialize();

        // Act
        presenter.executeViewItemActionCommand.execute({ resourceId: '42', actionId: 'review' });

        // Assert
        expect(presenter.viewItemActions()).toEqual([]);
        expect(unavailable.execute).not.toHaveBeenCalled();
        presenter.dispose();
    });

    it('offers no actions when no feature contributed one', () => {
        // Arrange
        activeRegistry = new ViewItemActionRegistry(testReactivity, []);
        activeErrorHandler = vi.fn();
        const presenter = new ItemPresenterStub(testReactivity);

        // Act
        presenter.initialize();

        // Assert
        expect(presenter.viewItemActions()).toEqual([]);
        presenter.dispose();
    });

    it('reports a feature action failure instead of silently losing it', async () => {
        // Arrange
        const failure = new Error('Action failed');
        const handleError = vi.fn();
        activeRegistry = new ViewItemActionRegistry(testReactivity, [
            {
                id: 'review',
                order: 100,
                labelKey: 'loc.review',
                iconName: 'box',
                isAvailable: testReactivity.signal(true),
                execute: vi.fn().mockRejectedValue(failure),
            } satisfies IViewItemAction,
        ]);
        activeErrorHandler = handleError;
        const presenter = new ItemPresenterStub(testReactivity);
        presenter.initialize();

        // Act
        presenter.executeViewItemActionCommand.execute({ resourceId: '42', actionId: 'review' });

        // Assert
        await vi.waitFor(() => expect(handleError).toHaveBeenCalledWith(failure));
        presenter.dispose();
    });

    it('rejects a choice for an action that offers no choices', async () => {
        // Arrange
        const execute = vi.fn().mockResolvedValue(undefined);
        activeRegistry = new ViewItemActionRegistry(testReactivity, [
            {
                id: 'review',
                order: 100,
                labelKey: 'loc.review',
                iconName: 'box',
                isAvailable: testReactivity.signal(true),
                execute,
            },
        ]);
        activeErrorHandler = vi.fn();
        const presenter = new ItemPresenterStub(testReactivity);
        presenter.initialize();

        // Act
        presenter.executeViewItemActionCommand.execute({
            resourceId: '42',
            actionId: 'review',
            choiceId: 'team',
        });

        // Assert
        await vi.waitFor(() =>
            expect(presenter.executeViewItemActionCommand.isExecuting()).toBe(false),
        );
        expect(execute).not.toHaveBeenCalled();
        presenter.dispose();
    });

    it('does not open an action that is unavailable or unknown', () => {
        // Arrange
        const open = vi.fn();
        activeRegistry = new ViewItemActionRegistry(testReactivity, [
            {
                id: 'review',
                order: 100,
                labelKey: 'loc.review',
                iconName: 'box',
                isAvailable: testReactivity.signal(false),
                open,
                execute: vi.fn(),
            },
        ]);
        activeErrorHandler = vi.fn();
        const presenter = new ItemPresenterStub(testReactivity);

        // Act
        presenter.openViewItemActionCommand.execute('review');
        presenter.openViewItemActionCommand.execute('missing');

        // Assert
        expect(open).not.toHaveBeenCalled();
        presenter.dispose();
    });
});
