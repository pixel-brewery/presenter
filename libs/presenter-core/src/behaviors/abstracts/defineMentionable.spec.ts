// #region Imports

import { describe, expect, it, vi } from 'vitest';
import type { IViewMentionRegistry } from '../../mentions/interfaces/IViewMentionRegistry.js';
import type { IViewMentionSource } from '../../mentions/interfaces/IViewMentionSource.js';
import { ViewPresenter } from '../../presenters/abstracts/ViewPresenter.js';
import { testReactivity } from '../../reactivity/testReactivity.js';
import { defineMentionable } from './defineMentionable.js';

// #endregion

/** The registry the next constructed presenter resolves; each case arranges its own. */
let activeRegistry: IViewMentionRegistry | undefined;

const Mentionable = defineMentionable(() => {
    if (!activeRegistry) {
        throw new Error('The spec did not arrange a view mention registry.');
    }

    return activeRegistry;
});

class MentionablePresenter extends Mentionable(ViewPresenter) {
    // #region Methods

    public override getViewMentionSource(): IViewMentionSource {
        return { viewKey: 'orders.list', routePrefix: '/orders', items: () => [] };
    }

    // #endregion
}

class EmptyMentionablePresenter extends Mentionable(ViewPresenter) {
    // #region Methods

    public override getViewMentionSource(): null {
        return null;
    }

    // #endregion
}

/** Builds a registry double whose `register` is the given spy. */
function createRegistry(register: IViewMentionRegistry['register']): IViewMentionRegistry {
    return { activeViewKey: null, register, items: () => [] };
}

describe('Mentionable presenter behavior', () => {
    it('registers the current source when initialized', () => {
        // Arrange
        const register = vi.fn().mockReturnValue(vi.fn());
        activeRegistry = createRegistry(register);
        const presenter = new MentionablePresenter(testReactivity);

        // Act
        presenter.initialize();

        // Assert
        expect(register).toHaveBeenCalledWith(expect.objectContaining({ viewKey: 'orders.list' }));
        expect(presenter.initialized()).toBe(true);
    });

    it('releases its registration when disposed', () => {
        // Arrange
        const unregister = vi.fn();
        const register = vi.fn().mockReturnValue(unregister);
        activeRegistry = createRegistry(register);
        const presenter = new MentionablePresenter(testReactivity);
        presenter.initialize();

        // Act
        presenter.dispose();

        // Assert
        expect(unregister).toHaveBeenCalledOnce();
        expect(presenter.disposed()).toBe(true);
    });

    it('replaces an earlier registration when initialized again', () => {
        // Arrange
        const firstUnregister = vi.fn();
        const secondUnregister = vi.fn();
        const register = vi
            .fn()
            .mockReturnValueOnce(firstUnregister)
            .mockReturnValueOnce(secondUnregister);
        activeRegistry = createRegistry(register);
        const presenter = new MentionablePresenter(testReactivity);
        presenter.initialize();

        // Act
        presenter.initialize();

        // Assert
        expect(firstUnregister).toHaveBeenCalledOnce();
        expect(secondUnregister).not.toHaveBeenCalled();
        expect(register).toHaveBeenCalledTimes(2);
    });

    it('does not register a presenter without a mention context', () => {
        // Arrange
        const register = vi.fn();
        activeRegistry = createRegistry(register);
        const presenter = new EmptyMentionablePresenter(testReactivity);

        // Act
        presenter.initialize();

        // Assert
        expect(register).not.toHaveBeenCalled();
    });

    it('does not release the registration again after disposal', () => {
        // Arrange
        const unregister = vi.fn();
        const register = vi.fn().mockReturnValue(unregister);
        activeRegistry = createRegistry(register);
        const presenter = new MentionablePresenter(testReactivity);
        presenter.initialize();
        presenter.dispose();

        // Act
        presenter.dispose();

        // Assert
        expect(unregister).toHaveBeenCalledOnce();
    });

    it('resolves its registry once while the presenter is constructed', () => {
        // Arrange
        const register = vi.fn().mockReturnValue(vi.fn());
        activeRegistry = createRegistry(register);
        const presenter = new MentionablePresenter(testReactivity);
        activeRegistry = createRegistry(vi.fn());

        // Act
        presenter.initialize();

        // Assert
        expect(register).toHaveBeenCalledOnce();
    });
});
