// #region Imports

import { map, pipe } from '@pixel-brewery/presenter-core';
import { effect } from '@preact/signals-core';
import { describe, expect, it } from 'vitest';
import { SignalSubject } from './SignalSubject.js';

// #endregion

describe('SignalSubject', () => {
    it('replays its initial value to a new subscriber', () => {
        // Arrange
        const subject = new SignalSubject<number>(1);
        const received: Array<number> = [];

        // Act
        subject.subscribe((value) => received.push(value));

        // Assert
        expect(received).toEqual([1]);
    });

    it('exposes emissions of a piped subject as a Preact-tracked signal', () => {
        // Arrange
        const subject = new SignalSubject<number>();
        const doubled = pipe<number, number>(
            subject,
            map((value: number) => value * 2),
        );
        const observed: Array<number | undefined> = [];
        const stop = effect(() => {
            observed.push(doubled.asReadonly()());
        });

        // Act
        subject.next(4);
        stop();

        // Assert
        expect(observed).toEqual([undefined, 8]);
    });
});
