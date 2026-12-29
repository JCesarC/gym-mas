import { describe, expect, it } from 'vitest';
import type { RoutineItem } from './schemas';
import { normalizeReps } from './routines';

const exerciseId = '22222222-2222-4222-8222-222222222222';

const item = (
  repMin: number | undefined,
  repMax: number | undefined,
): RoutineItem => ({
  exerciseId,
  targetSets: 3,
  repMin,
  repMax,
  restSec: 90,
});

describe('normalizeReps', () => {
  it('keeps the range when repMin is not greater than repMax', () => {
    expect(normalizeReps(item(8, 12))).toEqual({
      exerciseId,
      targetSets: 3,
      repMin: 8,
      repMax: 12,
      restSec: 90,
    });
  });

  it('uses repMin for both when repMax is empty', () => {
    expect(normalizeReps(item(8, undefined))).toEqual({
      exerciseId,
      targetSets: 3,
      repMin: 8,
      repMax: 8,
      restSec: 90,
    });
  });

  it('uses repMax for both when repMin is empty', () => {
    expect(normalizeReps(item(undefined, 10))).toEqual({
      exerciseId,
      targetSets: 3,
      repMin: 10,
      repMax: 10,
      restSec: 90,
    });
  });

  it('swaps the values when repMin is greater than repMax', () => {
    expect(normalizeReps(item(12, 8))).toEqual({
      exerciseId,
      targetSets: 3,
      repMin: 8,
      repMax: 12,
      restSec: 90,
    });
  });

  it('leaves both undefined when both are empty', () => {
    const normalized = normalizeReps(item(undefined, undefined));
    expect(normalized.repMin).toBeUndefined();
    expect(normalized.repMax).toBeUndefined();
  });
});
