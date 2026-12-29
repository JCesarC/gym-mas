import type { Exercise, Preferences, Routine } from '@gymmas/core';
import { useLiveQuery } from 'dexie-react-hooks';
import { repositories } from './index';
import type { LastWeight } from './repositories';

/** Undefined while loading. */
export function usePreferences(): Preferences | undefined {
  return useLiveQuery(() => repositories.preferences.get());
}

/** Undefined while loading. */
export function useExercises(): Exercise[] | undefined {
  return useLiveQuery(() => repositories.exercises.list());
}

/** Undefined while loading, null if it is missing or deleted. */
export function useExercise(id: string): Exercise | null | undefined {
  return useLiveQuery(
    async () => (await repositories.exercises.get(id)) ?? null,
    [id],
  );
}

/** Undefined while loading. */
export function useRoutines(): Routine[] | undefined {
  return useLiveQuery(() => repositories.routines.list());
}

/** Undefined while loading, null if it is missing or deleted. */
export function useRoutine(id: string): Routine | null | undefined {
  return useLiveQuery(
    async () => (await repositories.routines.get(id)) ?? null,
    [id],
  );
}

/** Undefined while loading. Includes the deleted ones. */
export function useAllExercises(): Exercise[] | undefined {
  return useLiveQuery(() => repositories.exercises.listWithDeleted());
}

/** Undefined while loading. */
export function useRoutinesWithExercise(
  exerciseId: string,
): Routine[] | undefined {
  return useLiveQuery(
    () => repositories.routines.listByExercise(exerciseId),
    [exerciseId],
  );
}

/** Undefined while loading. */
export function useLastWeights(): Map<string, LastWeight> | undefined {
  return useLiveQuery(() => repositories.workoutSets.listLastWeights());
}
