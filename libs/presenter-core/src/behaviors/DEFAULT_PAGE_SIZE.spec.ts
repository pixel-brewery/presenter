// #region Imports

import { describe, expect, it } from 'vitest';
import { ViewPresenter } from '../presenters/abstracts/ViewPresenter.js';
import { testReactivity } from '../reactivity/testReactivity.js';
import { Pageable } from './abstracts/Pageable.js';
import { DEFAULT_PAGE_SIZE } from './DEFAULT_PAGE_SIZE.js';

// #endregion

class DefaultPagedViewPresenter extends Pageable(ViewPresenter) {}

class ConfiguredPagedViewPresenter extends Pageable(ViewPresenter, DEFAULT_PAGE_SIZE * 2) {}

describe('DEFAULT_PAGE_SIZE', () => {
    it('names a bounded page a data query can request', () => {
        // Arrange
        const size: number = DEFAULT_PAGE_SIZE;

        // Act
        const actual = Number.isSafeInteger(size) && size > 0;

        // Assert
        expect(actual).toBe(true);
        expect(size).toBe(20);
    });

    it('is the page size a composition that configures none falls back to', () => {
        // Arrange
        const presenter = new DefaultPagedViewPresenter(testReactivity);

        // Act
        const actual = presenter.take();

        // Assert
        expect(actual).toBe(DEFAULT_PAGE_SIZE);
    });

    it('does not override the page size a composition configured itself', () => {
        // Arrange
        const presenter = new ConfiguredPagedViewPresenter(testReactivity);

        // Act
        const actual = presenter.take();

        // Assert
        expect(actual).not.toBe(DEFAULT_PAGE_SIZE);
        expect(actual).toBe(40);
    });
});
