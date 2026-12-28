import { describe, expect, it } from 'vitest';
import { convertWeight, displayWeight, resolveExerciseUnit } from './units';

describe('convertWeight', () => {
  it('converts lb to kg', () => {
    expect(convertWeight(100, 'lb', 'kg')).toBeCloseTo(45.359237, 6);
  });

  it('converts kg to lb', () => {
    expect(convertWeight(60, 'kg', 'lb')).toBeCloseTo(132.277357, 6);
  });

  it('returns the value unchanged for the same unit', () => {
    expect(convertWeight(61.25, 'kg', 'kg')).toBe(61.25);
    expect(convertWeight(61.25, 'lb', 'lb')).toBe(61.25);
  });
});

describe('displayWeight', () => {
  it('rounds a converted lb to kg to one decimal', () => {
    expect(displayWeight(135, 'lb', 'kg')).toEqual({
      value: 61.2,
      converted: true,
    });
  });

  it('rounds a converted kg to lb to one decimal', () => {
    expect(displayWeight(20, 'kg', 'lb')).toEqual({
      value: 44.1,
      converted: true,
    });
  });

  it('does not round a value in its own unit', () => {
    expect(displayWeight(61.25, 'kg', 'kg')).toEqual({
      value: 61.25,
      converted: false,
    });
  });
});

describe('resolveExerciseUnit', () => {
  it('uses the exercise unit over the setting', () => {
    expect(resolveExerciseUnit({ unit: 'lb' }, { exerciseUnit: 'kg' })).toBe(
      'lb',
    );
  });

  it('falls back to the setting when the exercise has no unit', () => {
    expect(
      resolveExerciseUnit({ unit: undefined }, { exerciseUnit: 'kg' }),
    ).toBe('kg');
  });
});
