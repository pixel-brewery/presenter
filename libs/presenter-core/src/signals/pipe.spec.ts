// #region Imports

import { describe, expect, it } from 'vitest';
import { testReactivity } from '../reactivity/testReactivity.js';
import { map } from './operators/map.js';
import { pipe } from './pipe.js';
import { SignalSubject } from './SignalSubject.js';

// #endregion

describe('signal pipe', () => {
    it('returns the source when no operators are supplied', () => {
        // Arrange
        const source = new SignalSubject(testReactivity, 3);

        // Act
        const result = pipe<number, number>(source);

        // Assert
        expect(result).toBe(source);
    });

    it('composes projections across different value types in order', () => {
        // Arrange
        const source = new SignalSubject<number>(testReactivity);
        const result = pipe<number, string>(
            source,
            map((value: number): number => value * 2),
            map((value: number): string => `Result: ${value}`),
        );

        // Act
        source.next(3);

        // Assert
        expect(result.value).toBe('Result: 6');
        expect(source.value).toBe(3);
    });
});
