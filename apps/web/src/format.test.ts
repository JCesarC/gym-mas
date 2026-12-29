import { describe, expect, it } from 'vitest';
import { formatTargets, formatWeight } from './format';

describe('formatWeight', () => {
  it('keeps the value and unit when converting to the same unit', () => {
    expect(formatWeight(62.5, 'kg', 'kg')).toBe('62.5 kg');
  });

  it('converts kilograms to pounds with the approximation mark', () => {
    expect(formatWeight(62.5, 'kg', 'lb')).toBe('≈ 137.8 lb');
  });

  it('converts pounds to kilograms with the approximation mark', () => {
    expect(formatWeight(100, 'lb', 'kg')).toBe('≈ 45.4 kg');
  });
});

describe('formatTargets', () => {
  const exerciseId = '3f0c1f0e-6a55-4a0e-9d3b-0a4f5f0f6c11';

  it.each([
    [{ targetSets: 3, repMin: 8, repMax: 12, restSec: 90 }, '3 × 8–12 · 90 s'],
    [{ targetSets: 3, repMin: 10, repMax: 10 }, '3 × 10'],
    [{ targetSets: 3 }, '3 series'],
    [{ targetSets: 1 }, '1 serie'],
    [{ repMin: 8, repMax: 12 }, '8–12 reps'],
    [{ targetMinutes: 20 }, '20 min'],
    [{}, 'Sin objetivos'],
  ])('formats %o as %s', (targets, expected) => {
    expect(formatTargets({ exerciseId, ...targets })).toBe(expected);
  });
});
