import type { Exercise } from '@gymmas/core';
import type { Database } from './database';

const EXERCISE_ID_PREFIX = '00000000-0000-4000-8000-';
const SEED_TIMESTAMP = '2026-01-01T00:00:00.000Z';

// Names are data, not UI text, so they live here and not in strings.es.ts.
const exerciseSeeds: ReadonlyArray<
  [
    name: string,
    kind: Exercise['kind'],
    muscleGroup: Exercise['muscleGroup'],
    equipment: Exercise['equipment'],
    loadMode: Exercise['loadMode'],
  ]
> = [
  ['Press de banca con barra', 'strength', 'chest', 'barbell', 'total'],
  ['Press inclinado con barra', 'strength', 'chest', 'barbell', 'total'],
  [
    'Press de banca con mancuernas',
    'strength',
    'chest',
    'dumbbell',
    'per_side',
  ],
  [
    'Press inclinado con mancuernas',
    'strength',
    'chest',
    'dumbbell',
    'per_side',
  ],
  ['Press de pecho en máquina', 'strength', 'chest', 'machine', 'total'],
  ['Aperturas en máquina', 'strength', 'chest', 'machine', 'total'],
  ['Cruce de poleas', 'strength', 'chest', 'cable', 'per_side'],
  ['Lagartijas', 'strength', 'chest', 'bodyweight', 'bodyweight'],
  ['Dominadas', 'strength', 'back', 'bodyweight', 'bodyweight'],
  ['Jalón al pecho', 'strength', 'back', 'cable', 'total'],
  ['Remo con barra', 'strength', 'back', 'barbell', 'total'],
  ['Remo con mancuerna', 'strength', 'back', 'dumbbell', 'per_side'],
  ['Remo sentado en polea', 'strength', 'back', 'cable', 'total'],
  ['Remo en máquina', 'strength', 'back', 'machine', 'total'],
  ['Peso muerto', 'strength', 'back', 'barbell', 'total'],
  ['Press militar con barra', 'strength', 'shoulders', 'barbell', 'total'],
  [
    'Press de hombros con mancuernas',
    'strength',
    'shoulders',
    'dumbbell',
    'per_side',
  ],
  ['Press de hombros en máquina', 'strength', 'shoulders', 'machine', 'total'],
  [
    'Elevaciones laterales con mancuernas',
    'strength',
    'shoulders',
    'dumbbell',
    'per_side',
  ],
  ['Pájaros con mancuernas', 'strength', 'shoulders', 'dumbbell', 'per_side'],
  ['Face pull en polea', 'strength', 'shoulders', 'cable', 'total'],
  ['Curl con barra', 'strength', 'biceps', 'barbell', 'total'],
  ['Curl con mancuernas', 'strength', 'biceps', 'dumbbell', 'per_side'],
  ['Curl martillo', 'strength', 'biceps', 'dumbbell', 'per_side'],
  ['Curl en polea', 'strength', 'biceps', 'cable', 'total'],
  ['Extensión de tríceps en polea', 'strength', 'triceps', 'cable', 'total'],
  [
    'Extensión de tríceps sobre la cabeza',
    'strength',
    'triceps',
    'dumbbell',
    'total',
  ],
  ['Fondos en paralelas', 'strength', 'triceps', 'bodyweight', 'bodyweight'],
  ['Sentadilla con barra', 'strength', 'quads', 'barbell', 'total'],
  ['Sentadilla en Smith', 'strength', 'quads', 'smith', 'total'],
  ['Prensa de piernas', 'strength', 'quads', 'machine', 'total'],
  ['Extensión de piernas', 'strength', 'quads', 'machine', 'total'],
  ['Desplantes con mancuernas', 'strength', 'quads', 'dumbbell', 'per_side'],
  ['Peso muerto rumano', 'strength', 'hamstrings', 'barbell', 'total'],
  ['Curl femoral en máquina', 'strength', 'hamstrings', 'machine', 'total'],
  ['Hip thrust con barra', 'strength', 'glutes', 'barbell', 'total'],
  [
    'Elevación de pantorrillas en máquina',
    'strength',
    'calves',
    'machine',
    'total',
  ],
  ['Plancha', 'strength', 'core', 'bodyweight', 'bodyweight'],
  ['Crunch en polea', 'strength', 'core', 'cable', 'total'],
  ['Caminadora', 'cardio', 'cardio', 'cardio_machine', 'total'],
  ['Bicicleta fija', 'cardio', 'cardio', 'cardio_machine', 'total'],
  ['Elíptica', 'cardio', 'cardio', 'cardio_machine', 'total'],
];

/**
 * The ids and timestamps are fixed so that two devices hold the same
 * exercises, and any edit is newer than the original. Never renumber the
 * rows; new exercises go at the end.
 */
export const preloadedExercises: Exercise[] = exerciseSeeds.map(
  ([name, kind, muscleGroup, equipment, loadMode], index) => ({
    id: `${EXERCISE_ID_PREFIX}${String(index + 1).padStart(12, '0')}`,
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
    deletedAt: null,
    name,
    kind,
    muscleGroup,
    equipment,
    loadMode,
  }),
);

/** Adds the preloaded exercises when the database is created for the first time. */
export function seedOnCreate(db: Database): void {
  db.on('populate', (trans) =>
    trans.table<Exercise>('exercises').bulkAdd(preloadedExercises),
  );
}
