import { describe, expect, it } from 'vitest';
import { startOfWeek } from './dates';

describe('startOfWeek', () => {
  it('returns the previous Monday for a Sunday', () => {
    const sunday = new Date(2026, 11, 27, 20, 0);
    expect(startOfWeek(sunday)).toEqual(new Date(2026, 11, 21));
  });

  it('returns the same instant for a Monday at 00:00', () => {
    const monday = new Date(2026, 11, 28);
    expect(startOfWeek(monday)).toEqual(new Date(2026, 11, 28));
  });

  it('crosses the end of the year', () => {
    const friday = new Date(2027, 0, 1, 9, 0);
    expect(startOfWeek(friday)).toEqual(new Date(2026, 11, 28));
  });

  it('returns a new date and does not modify its argument', () => {
    const monday = new Date(2026, 11, 28);
    const result = startOfWeek(monday);
    expect(result).not.toBe(monday);

    const sunday = new Date(2026, 11, 27, 20, 0);
    startOfWeek(sunday);
    expect(sunday).toEqual(new Date(2026, 11, 27, 20, 0));
  });
});
