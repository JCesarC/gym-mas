import type { RoutineItem } from './schemas';

/**
 * With only one of `repMin` and `repMax`, it is used for both. With
 * `repMin` greater than `repMax`, they are swapped. Everything else
 * stays the same.
 */
export function normalizeReps(item: RoutineItem): RoutineItem {
  const { repMin, repMax } = item;
  if (repMin === undefined && repMax === undefined) {
    return item;
  }
  if (repMin === undefined) {
    return { ...item, repMin: repMax, repMax };
  }
  if (repMax === undefined) {
    return { ...item, repMin, repMax: repMin };
  }
  if (repMin <= repMax) {
    return item;
  }
  return { ...item, repMin: repMax, repMax: repMin };
}
