import type { Exercise, Preferences, WeightUnit } from './schemas';

export const KG_PER_LB = 0.45359237;

/** Converts without rounding. Same unit returns the value unchanged. */
export function convertWeight(
  value: number,
  from: WeightUnit,
  to: WeightUnit,
): number {
  if (from === to) return value;
  return from === 'kg' ? value / KG_PER_LB : value * KG_PER_LB;
}

/** Value for the screen. Rounded to one decimal only when it was converted. */
export function displayWeight(
  value: number,
  from: WeightUnit,
  to: WeightUnit,
): { value: number; converted: boolean } {
  const converted = from !== to;
  const result = convertWeight(value, from, to);
  return {
    value: converted ? Math.round(result * 10) / 10 : result,
    converted,
  };
}

/** The exercise's own unit or, if it has none, the general setting. */
export function resolveExerciseUnit(
  exercise: Pick<Exercise, 'unit'>,
  preferences: Pick<Preferences, 'exerciseUnit'>,
): WeightUnit {
  return exercise.unit ?? preferences.exerciseUnit;
}
