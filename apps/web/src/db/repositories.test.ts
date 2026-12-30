import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type {
  Exercise,
  Routine,
  RoutineItem,
  Workout,
  WorkoutSet,
} from '@gymmas/core';
import { createDatabase } from './database';
import type { NewEntity } from './repository';
import { createRepositories } from './repositories';

const exerciseId = '11111111-1111-4111-8111-111111111111';
const createdExercise = (): NewEntity<Exercise> => ({
  name: 'Banca plana',
  kind: 'strength',
  muscleGroup: 'chest',
  equipment: 'barbell',
  loadMode: 'total',
});

const newRoutine = (position: number): NewEntity<Routine> => ({
  name: `Rutina ${position}`,
  position,
  status: 'draft',
  source: 'self',
  items: [],
});

const newWorkout = (
  startedAt: string,
  finishedAt?: string,
): NewEntity<Workout> => ({
  startedAt,
  finishedAt,
});

const nextDbName = (): string => `gymmas-test-${crypto.randomUUID()}`;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe('shared repository methods, tested with exercises', () => {
  it('creates an exercise with createdAt and updatedAt at the given time and deletedAt null', async () => {
    vi.setSystemTime(new Date('2026-12-28T10:00:00.000Z'));
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);

    const created = await repos.exercises.create(createdExercise());

    expect(created.createdAt).toBe('2026-12-28T10:00:00.000Z');
    expect(created.updatedAt).toBe('2026-12-28T10:00:00.000Z');
    expect(created.deletedAt).toBeNull();
    db.close();
  });

  it('updates an exercise at the later time, keeping id and createdAt', async () => {
    vi.setSystemTime(new Date('2026-12-28T10:00:00.000Z'));
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const created = await repos.exercises.create(createdExercise());

    vi.setSystemTime(new Date('2026-12-28T11:00:00.000Z'));
    const updated = await repos.exercises.update(created.id, {
      name: 'Sentadilla',
    });

    expect(updated.updatedAt).toBe('2026-12-28T11:00:00.000Z');
    expect(updated.createdAt).toBe('2026-12-28T10:00:00.000Z');
    expect(updated.id).toBe(created.id);
    expect(updated.name).toBe('Sentadilla');
    db.close();
  });

  it('throws on create with a blank name and writes no rows', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);

    await expect(
      repos.exercises.create({ ...createdExercise(), name: '  ' }),
    ).rejects.toThrow();

    expect(await db.exercises.count()).toBe(0);
    db.close();
  });

  it('throws on update with a blank name and keeps the stored name', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const created = await repos.exercises.create(createdExercise());

    await expect(
      repos.exercises.update(created.id, { name: '  ' }),
    ).rejects.toThrow();

    const stored = await repos.exercises.get(created.id);
    expect(stored?.name).toBe('Banca plana');
    db.close();
  });

  it('clears an optional field with { unit: undefined } on update', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const created = await repos.exercises.create({
      ...createdExercise(),
      unit: 'lb',
    });
    expect(created.unit).toBe('lb');

    const updated = await repos.exercises.update(created.id, {
      unit: undefined,
    });

    expect(updated.unit).toBeUndefined();
    db.close();
  });

  it('soft-deletes on remove: get is undefined, list excludes it, the row stays with deletedAt', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const created = await repos.exercises.create(createdExercise());

    await repos.exercises.remove(created.id);

    expect(await repos.exercises.get(created.id)).toBeUndefined();
    expect(await repos.exercises.list()).toEqual([]);
    const rows = await db.exercises.toArray();
    expect(rows).toHaveLength(1);
    expect(typeof rows[0]?.deletedAt).toBe('string');
    db.close();
  });

  it('throws when updating a removed exercise', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const created = await repos.exercises.create(createdExercise());
    await repos.exercises.remove(created.id);

    await expect(
      repos.exercises.update(created.id, { name: 'Otra' }),
    ).rejects.toThrow();
    db.close();
  });
});

describe('per-repository behaviour', () => {
  it('lists exercises sorted by name in Spanish collation', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    await repos.exercises.create({ ...createdExercise(), name: 'Zancada' });
    await repos.exercises.create({ ...createdExercise(), name: 'Ángulo' });
    await repos.exercises.create({ ...createdExercise(), name: 'Banca' });

    const names = (await repos.exercises.list()).map((e) => e.name);

    expect(names).toEqual(['Ángulo', 'Banca', 'Zancada']);
    db.close();
  });

  it('lists routines by position', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    await repos.routines.create(newRoutine(2));
    await repos.routines.create(newRoutine(0));
    await repos.routines.create(newRoutine(1));

    const positions = (await repos.routines.list()).map((r) => r.position);

    expect(positions).toEqual([0, 1, 2]);
    db.close();
  });

  it('lists workouts newest startedAt first', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    await repos.workouts.create(
      newWorkout('2026-12-20T08:00:00.000Z', '2026-12-20T09:00:00.000Z'),
    );
    await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z', '2026-12-27T09:00:00.000Z'),
    );
    await repos.workouts.create(
      newWorkout('2026-12-22T08:00:00.000Z', '2026-12-22T09:00:00.000Z'),
    );

    const startedAts = (await repos.workouts.list()).map((w) => w.startedAt);

    expect(startedAts).toEqual([
      '2026-12-27T08:00:00.000Z',
      '2026-12-22T08:00:00.000Z',
      '2026-12-20T08:00:00.000Z',
    ]);
    db.close();
  });

  it('throws when creating a workout while another is active', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    await repos.workouts.create(newWorkout('2026-12-27T08:00:00.000Z'));

    await expect(
      repos.workouts.create(newWorkout('2026-12-28T08:00:00.000Z')),
    ).rejects.toThrow();

    expect(await db.workouts.count()).toBe(1);
    db.close();
  });

  it('creates a finished workout while another is active', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    await repos.workouts.create(newWorkout('2026-12-27T08:00:00.000Z'));

    const finished = await repos.workouts.create(
      newWorkout('2026-12-28T08:00:00.000Z', '2026-12-28T09:00:00.000Z'),
    );

    expect(finished.startedAt).toBe('2026-12-28T08:00:00.000Z');
    expect(await db.workouts.count()).toBe(2);
    db.close();
  });

  it('throws when clearing finishedAt of a finished workout while another is active', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const active = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z'),
    );
    const finished = await repos.workouts.create(
      newWorkout('2026-12-28T08:00:00.000Z', '2026-12-28T09:00:00.000Z'),
    );

    await expect(
      repos.workouts.update(finished.id, { finishedAt: undefined }),
    ).rejects.toThrow();

    expect((await repos.workouts.getActive())?.id).toBe(active.id);
    db.close();
  });

  it('finishing the active workout makes getActive return undefined', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const active = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z'),
    );
    expect((await repos.workouts.getActive())?.id).toBe(active.id);

    await repos.workouts.update(active.id, {
      finishedAt: '2026-12-27T09:00:00.000Z',
    });

    expect(await repos.workouts.getActive()).toBeUndefined();
    db.close();
  });

  it('removing a workout soft-deletes its sets in the same transaction', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const workout = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z', '2026-12-27T09:00:00.000Z'),
    );
    const newSet = (position: number) => ({
      workoutId: workout.id,
      exerciseId,
      position,
      type: 'work' as const,
      weight: 60,
      unit: 'kg' as const,
      reps: 10,
      completedAt: '2026-12-27T08:10:00.000Z',
    });
    await repos.workoutSets.create(newSet(0));
    await repos.workoutSets.create(newSet(1));
    expect(await repos.workoutSets.listByWorkout(workout.id)).toHaveLength(2);

    await repos.workouts.remove(workout.id);

    expect(await repos.workoutSets.listByWorkout(workout.id)).toEqual([]);
    const setRows = await db.workoutSets.toArray();
    expect(setRows).toHaveLength(2);
    expect(setRows.every((set) => set.deletedAt !== null)).toBe(true);
    expect(await db.workouts.count()).toBe(1);
    db.close();
  });

  it('preferences.get on a new database returns kg defaults and writes nothing', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);

    const prefs = await repos.preferences.get();

    expect(prefs).toEqual({
      id: '00000000-0000-4000-8000-000000000000',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
      deletedAt: null,
      bodyWeightUnit: 'kg',
      exerciseUnit: 'kg',
    });
    expect(await db.preferences.count()).toBe(0);
    db.close();
  });

  it('preferences.update creates the single row and merges changes', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);

    await repos.preferences.update({ exerciseUnit: 'lb' });
    expect(await db.preferences.count()).toBe(1);

    await repos.preferences.update({ bodyWeightUnit: 'lb' });

    const prefs = await repos.preferences.get();
    expect(prefs.bodyWeightUnit).toBe('lb');
    expect(prefs.exerciseUnit).toBe('lb');
    expect(await db.preferences.count()).toBe(1);
    db.close();
  });

  it('preferences.update keeps createdAt on the second update and moves updatedAt to the new time', async () => {
    vi.setSystemTime(new Date('2026-12-28T10:00:00.000Z'));
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);

    await repos.preferences.update({ exerciseUnit: 'lb' });

    vi.setSystemTime(new Date('2026-12-28T11:00:00.000Z'));
    await repos.preferences.update({ bodyWeightUnit: 'lb' });

    const prefs = await repos.preferences.get();
    expect(prefs.updatedAt).toBe('2026-12-28T11:00:00.000Z');
    expect(prefs.createdAt).toBe('2026-12-28T10:00:00.000Z');
    db.close();
  });
});

describe('listLastWeights', () => {
  const seed = async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const exercise = await repos.exercises.create(createdExercise());
    return { db, repos, exercise };
  };

  const newSet = (
    workoutId: string,
    exerciseId: string,
    completedAt: string,
    options: { type: 'work' | 'warmup'; weight?: number; unit?: 'kg' | 'lb' },
  ): NewEntity<WorkoutSet> => ({
    workoutId,
    exerciseId,
    position: 0,
    completedAt,
    type: options.type,
    weight: options.weight,
    unit: options.unit,
  });

  it('returns an empty map when there are no sets', async () => {
    const { db, repos } = await seed();

    expect(await repos.workoutSets.listLastWeights()).toEqual(new Map());
    db.close();
  });

  it('returns the weight of the newest work set', async () => {
    const { db, repos, exercise } = await seed();
    const workout = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z', '2026-12-27T09:00:00.000Z'),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:10:00.000Z', {
        type: 'work',
        weight: 50,
        unit: 'kg',
      }),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:20:00.000Z', {
        type: 'work',
        weight: 55,
        unit: 'kg',
      }),
    );

    const lastWeights = await repos.workoutSets.listLastWeights();

    expect(lastWeights.get(exercise.id)).toEqual({ weight: 55, unit: 'kg' });
    db.close();
  });

  it('skips warmup sets', async () => {
    const { db, repos, exercise } = await seed();
    const workout = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z', '2026-12-27T09:00:00.000Z'),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:10:00.000Z', {
        type: 'work',
        weight: 50,
        unit: 'kg',
      }),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:20:00.000Z', {
        type: 'warmup',
        weight: 20,
        unit: 'kg',
      }),
    );

    const lastWeights = await repos.workoutSets.listLastWeights();

    expect(lastWeights.get(exercise.id)).toEqual({ weight: 50, unit: 'kg' });
    db.close();
  });

  it('skips removed sets', async () => {
    const { db, repos, exercise } = await seed();
    const workout = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z', '2026-12-27T09:00:00.000Z'),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:10:00.000Z', {
        type: 'work',
        weight: 50,
        unit: 'kg',
      }),
    );
    const second = await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:20:00.000Z', {
        type: 'work',
        weight: 55,
        unit: 'kg',
      }),
    );
    await repos.workoutSets.remove(second.id);

    const lastWeights = await repos.workoutSets.listLastWeights();

    expect(lastWeights.get(exercise.id)).toEqual({ weight: 50, unit: 'kg' });
    db.close();
  });

  it('skips work sets without weight', async () => {
    const { db, repos, exercise } = await seed();
    const workout = await repos.workouts.create(
      newWorkout('2026-12-27T08:00:00.000Z', '2026-12-27T09:00:00.000Z'),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:10:00.000Z', {
        type: 'work',
        weight: 50,
        unit: 'kg',
      }),
    );
    await repos.workoutSets.create(
      newSet(workout.id, exercise.id, '2026-12-27T08:20:00.000Z', {
        type: 'work',
      }),
    );

    const lastWeights = await repos.workoutSets.listLastWeights();

    expect(lastWeights.get(exercise.id)).toEqual({ weight: 50, unit: 'kg' });
    db.close();
  });
});

describe('persistence', () => {
  it('keeps data after closing the database and opening it again with the same name', async () => {
    const name = nextDbName();
    const first = createDatabase(name);
    const firstRepos = createRepositories(first);
    const exercise = await firstRepos.exercises.create(createdExercise());
    await firstRepos.preferences.update({ exerciseUnit: 'lb' });
    first.close();

    const second = createDatabase(name);
    const secondRepos = createRepositories(second);

    expect((await secondRepos.exercises.list()).map((e) => e.id)).toEqual([
      exercise.id,
    ]);
    expect((await secondRepos.preferences.get()).exerciseUnit).toBe('lb');
    second.close();
  });
});

describe('listByExercise', () => {
  const newItem = (exerciseId: string): RoutineItem => ({
    exerciseId,
    targetSets: 3,
    repMin: 8,
    repMax: 12,
    restSec: 90,
    targetMinutes: 45,
  });

  it('returns an empty list when no routine has the exercise', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const exercise = await repos.exercises.create(createdExercise());
    await repos.routines.create(newRoutine(1));

    expect(await repos.routines.listByExercise(exercise.id)).toEqual([]);
    db.close();
  });

  it('returns the routines with the exercise by position, not creation order', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const exercise = await repos.exercises.create(createdExercise());
    const atPosition2 = await repos.routines.create({
      ...newRoutine(2),
      items: [newItem(exercise.id)],
    });
    await repos.routines.create(newRoutine(3));
    const atPosition1 = await repos.routines.create({
      ...newRoutine(1),
      items: [newItem(exercise.id)],
    });

    const ids = (await repos.routines.listByExercise(exercise.id)).map(
      (routine) => routine.id,
    );

    expect(ids).toEqual([atPosition1.id, atPosition2.id]);
    db.close();
  });

  it('returns an empty list when the only routine with the exercise is removed', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const exercise = await repos.exercises.create(createdExercise());
    const routine = await repos.routines.create({
      ...newRoutine(1),
      items: [newItem(exercise.id)],
    });

    await repos.routines.remove(routine.id);

    expect(await repos.routines.listByExercise(exercise.id)).toEqual([]);
    db.close();
  });
});

describe('routines.add and exercises.listWithDeleted', () => {
  it('adds routines after the last one, starting at position 0', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);

    const first = await repos.routines.add({ name: 'Empuje', items: [] });

    expect(first.position).toBe(0);
    expect(first.status).toBe('active');
    expect(first.source).toBe('self');

    const second = await repos.routines.add({
      name: 'Tirón',
      items: [],
    });

    expect(second.position).toBe(1);
    db.close();
  });

  it('adds after the last living position, even if it was removed', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const at0 = await repos.routines.create(newRoutine(0));
    await repos.routines.create(newRoutine(1));

    await repos.routines.remove(at0.id);

    const added = await repos.routines.add({ name: 'Pierna', items: [] });

    expect(added.position).toBe(2);
    db.close();
  });

  it('listWithDeleted includes a removed exercise that list does not', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const kept = await repos.exercises.create(createdExercise());
    const removed = await repos.exercises.create({
      ...createdExercise(),
      name: 'Sentadilla',
    });

    await repos.exercises.remove(removed.id);

    expect((await repos.exercises.list()).map((e) => e.id)).toEqual([kept.id]);
    expect((await repos.exercises.listWithDeleted()).map((e) => e.id)).toEqual([
      kept.id,
      removed.id,
    ]);
    db.close();
  });
});

describe('routines.reorder', () => {
  it('saves the order and writes only the rows that move', async () => {
    const db = createDatabase(nextDbName());
    const repos = createRepositories(db);
    const a = await repos.routines.create(newRoutine(0));
    const b = await repos.routines.create(newRoutine(1));
    const c = await repos.routines.create(newRoutine(2));
    const order = [c.id, a.id, b.id];

    await repos.routines.reorder(order);
    const moved = await repos.routines.list();
    expect(moved.map((routine) => routine.id)).toEqual(order);
    expect(moved.map((routine) => routine.position)).toEqual([0, 1, 2]);

    const update = vi.spyOn(db.routines, 'update');
    await repos.routines.reorder(order);
    expect(update).not.toHaveBeenCalled();
    expect(await repos.routines.list()).toEqual(moved);
    update.mockRestore();
    db.close();
  });
});
