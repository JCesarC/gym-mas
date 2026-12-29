import {
  displayWeight,
  normalizeReps,
  type RoutineItem,
  type WeightUnit,
} from '@gymmas/core';
import { strings } from './strings.es';

/** Same unit: `62.5 kg`. Converted: `≈ 137.8 lb`. */
export function formatWeight(
  weight: number,
  from: WeightUnit,
  to: WeightUnit,
): string {
  const { value, converted } = displayWeight(weight, from, to);
  return converted ? `≈ ${value} ${to}` : `${value} ${from}`;
}

/** The target parts that exist, joined with ` · `, or `Sin objetivos`. */
export function formatTargets(item: RoutineItem): string {
  const { repMax, repMin, restSec, targetMinutes, targetSets } =
    normalizeReps(item);
  const parts: string[] = [];
  if (targetMinutes !== undefined) {
    parts.push(`${targetMinutes} min`);
  }
  if (repMin !== undefined && repMax !== undefined) {
    const reps = repMin === repMax ? `${repMin}` : `${repMin}–${repMax}`;
    parts.push(
      targetSets === undefined
        ? `${reps} ${strings.targets.reps}`
        : `${targetSets} × ${reps}`,
    );
  } else if (targetSets !== undefined) {
    parts.push(
      targetSets === 1
        ? `1 ${strings.targets.serie}`
        : `${targetSets} ${strings.targets.series}`,
    );
  }
  if (restSec !== undefined) {
    parts.push(`${restSec} s`);
  }
  return parts.length === 0 ? strings.targets.none : parts.join(' · ');
}
