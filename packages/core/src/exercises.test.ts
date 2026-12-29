import { describe, expect, it } from 'vitest';
import type { Exercise } from './schemas';
import { filterExercises } from './exercises';

const id = (suffix: number): string =>
  `00000000-0000-4000-8000-${String(suffix).padStart(12, '0')}`;

const exercise = (
  name: string,
  muscleGroup: Exercise['muscleGroup'],
  equipment: Exercise['equipment'],
  exerciseId: string,
): Exercise => ({
  id: exerciseId,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  deletedAt: null,
  name,
  kind: 'strength',
  muscleGroup,
  equipment,
  loadMode: 'total',
});

const jalon = exercise('Jalón al pecho', 'back', 'cable', id(1));
const remo = exercise('Remo con barra', 'back', 'barbell', id(2));
const press = exercise(
  'Press de banca con mancuernas',
  'chest',
  'dumbbell',
  id(3),
);
const exercises: Exercise[] = [jalon, remo, press];

describe('filterExercises', () => {
  it('returns all exercises in the same order with an empty query and no filters', () => {
    expect(filterExercises(exercises, { query: '' })).toEqual(exercises);
  });

  it('matches uppercase queries without accents', () => {
    expect(filterExercises(exercises, { query: 'JALON' })).toEqual([jalon]);
  });

  it('matches every word of the query in any order', () => {
    expect(filterExercises(exercises, { query: 'mancuernas press' })).toEqual([
      press,
    ]);
  });

  it('filters by muscle group', () => {
    expect(
      filterExercises(exercises, { query: '', muscleGroup: 'back' }),
    ).toEqual([jalon, remo]);
  });

  it('filters by muscle group and equipment together', () => {
    expect(
      filterExercises(exercises, {
        query: '',
        muscleGroup: 'back',
        equipment: 'barbell',
      }),
    ).toEqual([remo]);
  });

  it('combines the query with the muscle group', () => {
    expect(
      filterExercises(exercises, { query: 'remo', muscleGroup: 'chest' }),
    ).toEqual([]);
  });
});
