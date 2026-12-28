import Dexie, { type Table } from 'dexie';
import type {
  BodyMetric,
  Exercise,
  Preferences,
  Routine,
  Workout,
  WorkoutSet,
} from '@gymmas/core';

export type Database = Dexie & {
  exercises: Table<Exercise, string>;
  routines: Table<Routine, string>;
  workouts: Table<Workout, string>;
  workoutSets: Table<WorkoutSet, string>;
  bodyMetrics: Table<BodyMetric, string>;
  preferences: Table<Preferences, string>;
};

export function createDatabase(name = 'gymmas'): Database {
  const db = new Dexie(name) as Database;
  db.version(1).stores({
    exercises: 'id',
    routines: 'id',
    workouts: 'id, startedAt',
    workoutSets: 'id, workoutId, [exerciseId+completedAt]',
    bodyMetrics: 'id, measuredAt',
    preferences: 'id',
  });
  return db;
}
