import {
  exerciseSchema,
  preferencesSchema,
  routineSchema,
  workoutSchema,
  workoutSetSchema,
  type Preferences,
  type Routine,
  type WeightUnit,
  type Workout,
} from '@gymmas/core';
import Dexie, { type Table } from 'dexie';
import type { Database } from './database';
import { createRepository, type NewEntity } from './repository';

const PREFERENCES_ID = '00000000-0000-4000-8000-000000000000';
const PREFERENCES_DEFAULT_TIMESTAMP = '2026-01-01T00:00:00.000Z';

export interface LastWeight {
  weight: number;
  unit: WeightUnit;
}

const findActiveWorkout = async (
  workouts: Table<Workout, string>,
  exceptId?: string,
): Promise<Workout | undefined> =>
  workouts
    .filter(
      (workout) =>
        workout.deletedAt === null &&
        workout.finishedAt === undefined &&
        (exceptId === undefined || workout.id !== exceptId),
    )
    .first();

export function createRepositories(db: Database) {
  const exercises = createRepository(db.exercises, exerciseSchema);
  const routines = createRepository(db.routines, routineSchema);
  const workouts = createRepository(db.workouts, workoutSchema);
  const workoutSets = createRepository(db.workoutSets, workoutSetSchema);

  const listRoutines = async () => {
    const rows = await db.routines.toArray();
    return rows
      .filter((row) => row.deletedAt === null)
      .sort((a, b) => a.position - b.position);
  };

  return {
    exercises: {
      ...exercises,
      list: async () => {
        const rows = await db.exercises.toArray();
        return rows
          .filter((row) => row.deletedAt === null)
          .sort((a, b) => a.name.localeCompare(b.name, 'es'));
      },
      listWithDeleted: async () => {
        const rows = await db.exercises.toArray();
        return rows.sort((a, b) => a.name.localeCompare(b.name, 'es'));
      },
    },

    routines: {
      ...routines,
      list: listRoutines,
      listByExercise: async (exerciseId: string) =>
        (await listRoutines()).filter((routine) =>
          routine.items.some((item) => item.exerciseId === exerciseId),
        ),
      add: (input: Pick<Routine, 'name' | 'items'>): Promise<Routine> =>
        db.transaction('rw', db.routines, async () => {
          const rows = await db.routines.toArray();
          const living = rows.filter((row) => row.deletedAt === null);
          const position =
            living.length === 0
              ? 0
              : Math.max(...living.map((row) => row.position)) + 1;
          return routines.create({
            ...input,
            position,
            status: 'active',
            source: 'self',
          });
        }),

      reorder: (ids: readonly string[]): Promise<void> =>
        db.transaction('rw', db.routines, async () => {
          const rows = await db.routines.toArray();
          const now = new Date().toISOString();
          for (const [position, id] of ids.entries()) {
            const row = rows.find((routine) => routine.id === id);
            if (
              row === undefined ||
              row.deletedAt !== null ||
              row.position === position
            ) {
              continue;
            }
            await db.routines.update(id, { position, updatedAt: now });
          }
        }),
    },

    workouts: {
      ...workouts,
      list: async () => {
        const rows = await db.workouts.toArray();
        return rows
          .filter((row) => row.deletedAt === null)
          .sort(
            (a, b) =>
              new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
          );
      },

      getActive: () => findActiveWorkout(db.workouts),

      create: (input: NewEntity<Workout>) =>
        db.transaction('rw', db.workouts, async () => {
          if (input.finishedAt === undefined) {
            const active = await findActiveWorkout(db.workouts);
            if (active !== undefined) {
              throw new Error('A workout is already active');
            }
          }
          return workouts.create(input);
        }),

      update: (id: string, changes: Partial<NewEntity<Workout>>) =>
        db.transaction('rw', db.workouts, async () => {
          const existing = await db.workouts.get(id);
          if (existing === undefined || existing.deletedAt !== null) {
            throw new Error(`Workout ${id} is missing or deleted`);
          }
          const nextFinishedAt =
            'finishedAt' in changes ? changes.finishedAt : existing.finishedAt;
          if (nextFinishedAt === undefined) {
            const other = await findActiveWorkout(db.workouts, id);
            if (other !== undefined) {
              throw new Error('A workout is already active');
            }
          }
          return workouts.update(id, changes);
        }),

      remove: (id: string) =>
        db.transaction('rw', db.workouts, db.workoutSets, async () => {
          const workout = await db.workouts.get(id);
          if (workout === undefined || workout.deletedAt !== null) {
            throw new Error(`Workout ${id} is missing or deleted`);
          }
          const now = new Date().toISOString();
          await db.workoutSets
            .where('workoutId')
            .equals(id)
            .and((set) => set.deletedAt === null)
            .modify({ deletedAt: now, updatedAt: now });
          return workouts.remove(id);
        }),
    },

    workoutSets: {
      ...workoutSets,
      listByWorkout: (workoutId: string) =>
        db.workoutSets
          .where('workoutId')
          .equals(workoutId)
          .and((set) => set.deletedAt === null)
          .sortBy('position'),

      listLastWeights: async (): Promise<Map<string, LastWeight>> => {
        const ids = await db.exercises.toCollection().primaryKeys();
        const sets = await Promise.all(
          ids.map((id) =>
            db.workoutSets
              .where('[exerciseId+completedAt]')
              .between([id, Dexie.minKey], [id, Dexie.maxKey])
              .reverse()
              .filter(
                (set) =>
                  set.deletedAt === null &&
                  set.type === 'work' &&
                  set.weight !== undefined &&
                  set.unit !== undefined,
              )
              .first(),
          ),
        );
        const lastWeights = new Map<string, LastWeight>();
        ids.forEach((id, index) => {
          const set = sets[index];
          if (
            set !== undefined &&
            set.weight !== undefined &&
            set.unit !== undefined
          ) {
            lastWeights.set(id, { weight: set.weight, unit: set.unit });
          }
        });
        return lastWeights;
      },
    },

    preferences: {
      get: async (): Promise<Preferences> => {
        const row = await db.preferences.get(PREFERENCES_ID);
        if (row === undefined) {
          return {
            id: PREFERENCES_ID,
            createdAt: PREFERENCES_DEFAULT_TIMESTAMP,
            updatedAt: PREFERENCES_DEFAULT_TIMESTAMP,
            deletedAt: null,
            bodyWeightUnit: 'kg',
            exerciseUnit: 'kg',
          };
        }
        return row;
      },

      update: (changes: Partial<NewEntity<Preferences>>) =>
        db.transaction('rw', db.preferences, async () => {
          const existing = await db.preferences.get(PREFERENCES_ID);
          const now = new Date().toISOString();
          const row = preferencesSchema.parse({
            bodyWeightUnit: 'kg',
            exerciseUnit: 'kg',
            ...existing,
            ...changes,
            id: PREFERENCES_ID,
            createdAt: existing?.createdAt ?? now,
            updatedAt: now,
            deletedAt: null,
          });
          await db.preferences.put(row);
          return row;
        }),
    },
  };
}
