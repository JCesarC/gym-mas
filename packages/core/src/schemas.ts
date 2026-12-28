import { z } from 'zod';

export const weightUnitSchema = z.enum(['kg', 'lb']);

export const exerciseKindSchema = z.enum(['strength', 'cardio']);

export const muscleGroupSchema = z.enum([
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'quads',
  'hamstrings',
  'glutes',
  'calves',
  'core',
  'full_body',
  'cardio',
  'other',
]);

export const equipmentSchema = z.enum([
  'barbell',
  'dumbbell',
  'machine',
  'cable',
  'smith',
  'bodyweight',
  'kettlebell',
  'band',
  'cardio_machine',
  'other',
]);

export const loadModeSchema = z.enum(['total', 'per_side', 'bodyweight']);

export const routineStatusSchema = z.enum(['draft', 'active']);

export const routineSourceSchema = z.enum([
  'self',
  'claude',
  'app_ai',
  'coach',
]);

export const setTypeSchema = z.enum(['warmup', 'work']);

const id = z.uuid();
const createdAt = z.iso.datetime();
const updatedAt = z.iso.datetime();
const deletedAt = z.iso.datetime().nullable();
const name = z.string().trim().min(1).max(80);
const notes = z.string().max(1000);

export const exerciseSchema = z.object({
  id,
  createdAt,
  updatedAt,
  deletedAt,
  name,
  kind: exerciseKindSchema,
  muscleGroup: muscleGroupSchema,
  equipment: equipmentSchema,
  loadMode: loadModeSchema,
  unit: weightUnitSchema.optional(),
});

export type WeightUnit = z.infer<typeof weightUnitSchema>;
export type ExerciseKind = z.infer<typeof exerciseKindSchema>;
export type MuscleGroup = z.infer<typeof muscleGroupSchema>;
export type Equipment = z.infer<typeof equipmentSchema>;
export type LoadMode = z.infer<typeof loadModeSchema>;
export type RoutineStatus = z.infer<typeof routineStatusSchema>;
export type RoutineSource = z.infer<typeof routineSourceSchema>;
export type SetType = z.infer<typeof setTypeSchema>;
export type Exercise = z.infer<typeof exerciseSchema>;

export const routineItemSchema = z
  .object({
    exerciseId: z.uuid(),
    targetSets: z.int().min(1).optional(),
    repMin: z.int().min(1).optional(),
    repMax: z.int().min(1).optional(),
    restSec: z.number().min(0).optional(),
    targetMinutes: z.number().positive().optional(),
  })
  .superRefine((item, ctx) => {
    if ((item.repMin === undefined) !== (item.repMax === undefined)) {
      ctx.addIssue({
        code: 'custom',
        message: 'repMin and repMax must be present together',
      });
    }
    if (
      item.repMin !== undefined &&
      item.repMax !== undefined &&
      item.repMin > item.repMax
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'repMin must not be greater than repMax',
        path: ['repMin'],
      });
    }
  });

export type RoutineItem = z.infer<typeof routineItemSchema>;

export const routineSchema = z.object({
  id,
  createdAt,
  updatedAt,
  deletedAt,
  name,
  position: z.int().min(0),
  status: routineStatusSchema,
  source: routineSourceSchema,
  items: z.array(routineItemSchema),
});

export type Routine = z.infer<typeof routineSchema>;

export const workoutSchema = z
  .object({
    id,
    createdAt,
    updatedAt,
    deletedAt,
    routineId: z.uuid().optional(),
    startedAt: z.iso.datetime(),
    finishedAt: z.iso.datetime().optional(),
    notes: notes.optional(),
  })
  .superRefine((workout, ctx) => {
    if (
      workout.finishedAt !== undefined &&
      new Date(workout.finishedAt) < new Date(workout.startedAt)
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'finishedAt must not be earlier than startedAt',
        path: ['finishedAt'],
      });
    }
  });

export type Workout = z.infer<typeof workoutSchema>;

export const workoutSetSchema = z
  .object({
    id,
    createdAt,
    updatedAt,
    deletedAt,
    workoutId: z.uuid(),
    exerciseId: z.uuid(),
    position: z.int().min(0),
    type: setTypeSchema,
    weight: z.number().min(0).optional(),
    unit: weightUnitSchema.optional(),
    reps: z.int().min(1).optional(),
    effort: z.int().min(1).max(10).optional(),
    durationSec: z.number().min(0).optional(),
    distanceM: z.number().min(0).optional(),
    completedAt: z.iso.datetime(),
  })
  .superRefine((set, ctx) => {
    if ((set.weight === undefined) !== (set.unit === undefined)) {
      ctx.addIssue({
        code: 'custom',
        message: 'weight and unit must be present together',
      });
    }
  });

export type WorkoutSet = z.infer<typeof workoutSetSchema>;

export const bodyMetricSchema = z
  .object({
    id,
    createdAt,
    updatedAt,
    deletedAt,
    measuredAt: z.iso.datetime(),
    weight: z.number().positive().optional(),
    unit: weightUnitSchema.optional(),
    waistCm: z.number().positive().optional(),
    notes: notes.optional(),
  })
  .superRefine((metric, ctx) => {
    if ((metric.weight === undefined) !== (metric.unit === undefined)) {
      ctx.addIssue({
        code: 'custom',
        message: 'weight and unit must be present together',
      });
    }
  });

export type BodyMetric = z.infer<typeof bodyMetricSchema>;

export const preferencesSchema = z.object({
  id,
  createdAt,
  updatedAt,
  deletedAt,
  bodyWeightUnit: weightUnitSchema,
  exerciseUnit: weightUnitSchema,
});

export type Preferences = z.infer<typeof preferencesSchema>;
