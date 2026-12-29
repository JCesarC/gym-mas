import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { exerciseSchema } from '@gymmas/core';
import { createDatabase } from './database';
import { createRepositories } from './repositories';
import { preloadedExercises, seedOnCreate } from './seed';

const nextDbName = (): string => `gymmas-test-${crypto.randomUUID()}`;

describe('preloadedExercises', () => {
  it('has 42 exercises and every one passes exerciseSchema', () => {
    expect(preloadedExercises).toHaveLength(42);
    for (const exercise of preloadedExercises) {
      expect(() => exerciseSchema.parse(exercise)).not.toThrow();
    }
  });

  it('has unique ids and unique names', () => {
    expect(new Set(preloadedExercises.map((e) => e.id)).size).toBe(42);
    expect(new Set(preloadedExercises.map((e) => e.name)).size).toBe(42);
  });

  it('row 7 is Cruce de poleas with a fixed id, cable and per_side', () => {
    expect(preloadedExercises[6]).toMatchObject({
      id: '00000000-0000-4000-8000-000000000007',
      name: 'Cruce de poleas',
      equipment: 'cable',
      loadMode: 'per_side',
    });
  });
});

describe('seedOnCreate', () => {
  it('a new database with seedOnCreate has 42 exercises in list()', async () => {
    const db = createDatabase(nextDbName());
    seedOnCreate(db);
    const repos = createRepositories(db);

    expect(await repos.exercises.list()).toHaveLength(42);
    db.close();
  });

  it('a removed exercise does not come back after closing and opening again', async () => {
    const name = nextDbName();
    const first = createDatabase(name);
    seedOnCreate(first);
    const firstRepos = createRepositories(first);
    await firstRepos.exercises.remove('00000000-0000-4000-8000-000000000001');
    first.close();

    const second = createDatabase(name);
    seedOnCreate(second);
    const secondRepos = createRepositories(second);

    expect(await secondRepos.exercises.list()).toHaveLength(41);
    second.close();
  });
});
