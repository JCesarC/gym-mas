import type { Exercise, Preferences } from '@gymmas/core';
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

/** Undefined while loading. */
export function useLastWeights(): Map<string, LastWeight> | undefined {
  return useLiveQuery(() => repositories.workoutSets.listLastWeights());
}
