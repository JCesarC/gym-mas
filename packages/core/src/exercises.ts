import type { Equipment, Exercise, MuscleGroup } from './schemas';

export interface ExerciseFilter {
  query: string;
  muscleGroup?: MuscleGroup | undefined;
  equipment?: Equipment | undefined;
}

const normalize = (text: string): string =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/**
 * Keeps the order it receives. An absent filter does not filter. The name
 * must contain every word of the query, in any order, without case or accents.
 */
export function filterExercises(
  exercises: readonly Exercise[],
  filter: ExerciseFilter,
): Exercise[] {
  const words = normalize(filter.query).split(' ').filter(Boolean);
  return exercises.filter((exercise) => {
    const name = normalize(exercise.name);
    const matchesQuery = words.every((word) => name.includes(word));
    const matchesMuscle =
      filter.muscleGroup === undefined ||
      exercise.muscleGroup === filter.muscleGroup;
    const matchesEquipment =
      filter.equipment === undefined || exercise.equipment === filter.equipment;
    return matchesQuery && matchesMuscle && matchesEquipment;
  });
}
