import { describe, expect, it } from 'vitest';
import {
  bodyMetricSchema,
  exerciseSchema,
  preferencesSchema,
  routineItemSchema,
  routineSchema,
  workoutSchema,
  workoutSetSchema,
} from './schemas';

const exerciseId = '11111111-1111-4111-8111-111111111111';
const workoutId = '22222222-2222-4222-8222-222222222222';
const routineId = '33333333-3333-4333-8333-333333333333';
const entityId = '44444444-4444-4444-8444-444444444444';
const timestamp = '2026-12-27T18:00:00.000Z';

const base = {
  id: entityId,
  createdAt: timestamp,
  updatedAt: timestamp,
  deletedAt: null,
};

describe('valid objects are accepted', () => {
  it('accepts a valid exercise', () => {
    const result = exerciseSchema.safeParse({
      ...base,
      name: 'Push Up',
      kind: 'strength',
      muscleGroup: 'chest',
      equipment: 'bodyweight',
      loadMode: 'bodyweight',
    });
    expect(result.success).toBe(true);
  });

  it('accepts a valid routine item', () => {
    const result = routineItemSchema.safeParse({
      exerciseId,
      targetSets: 3,
      repMin: 8,
      repMax: 12,
      restSec: 90,
    });
    expect(result.success).toBe(true);
  });

  it('accepts a valid routine', () => {
    const result = routineSchema.safeParse({
      ...base,
      name: 'Full Body A',
      position: 0,
      status: 'active',
      source: 'self',
      items: [{ exerciseId }],
    });
    expect(result.success).toBe(true);
  });

  it('accepts a valid workout', () => {
    const result = workoutSchema.safeParse({
      ...base,
      routineId,
      startedAt: timestamp,
      finishedAt: timestamp,
    });
    expect(result.success).toBe(true);
  });

  it('accepts a valid workout set', () => {
    const result = workoutSetSchema.safeParse({
      ...base,
      workoutId,
      exerciseId,
      position: 0,
      type: 'work',
      weight: 60,
      unit: 'kg',
      reps: 10,
      effort: 8,
      completedAt: timestamp,
    });
    expect(result.success).toBe(true);
  });

  it('accepts a valid body metric', () => {
    const result = bodyMetricSchema.safeParse({
      ...base,
      measuredAt: timestamp,
      weight: 78.5,
      unit: 'kg',
    });
    expect(result.success).toBe(true);
  });

  it('accepts valid preferences', () => {
    const result = preferencesSchema.safeParse({
      ...base,
      bodyWeightUnit: 'kg',
      exerciseUnit: 'lb',
    });
    expect(result.success).toBe(true);
  });
});

describe('invalid objects are rejected', () => {
  it('rejects an id that is not a UUID', () => {
    const result = exerciseSchema.safeParse({
      ...base,
      id: 'not-a-uuid',
      name: 'Push Up',
      kind: 'strength',
      muscleGroup: 'chest',
      equipment: 'bodyweight',
      loadMode: 'bodyweight',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a createdAt without time', () => {
    const result = exerciseSchema.safeParse({
      ...base,
      createdAt: '2026-12-27',
      name: 'Push Up',
      kind: 'strength',
      muscleGroup: 'chest',
      equipment: 'bodyweight',
      loadMode: 'bodyweight',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a workout set with weight but no unit', () => {
    const result = workoutSetSchema.safeParse({
      ...base,
      workoutId,
      exerciseId,
      position: 0,
      type: 'work',
      weight: 40,
      completedAt: timestamp,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a workout set with unit but no weight', () => {
    const result = workoutSetSchema.safeParse({
      ...base,
      workoutId,
      exerciseId,
      position: 0,
      type: 'work',
      unit: 'kg',
      completedAt: timestamp,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a workout set with fractional reps', () => {
    const result = workoutSetSchema.safeParse({
      ...base,
      workoutId,
      exerciseId,
      position: 0,
      type: 'work',
      reps: 8.5,
      completedAt: timestamp,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a workout set with effort above 10', () => {
    const result = workoutSetSchema.safeParse({
      ...base,
      workoutId,
      exerciseId,
      position: 0,
      type: 'work',
      effort: 11,
      completedAt: timestamp,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a body metric with weight 0', () => {
    const result = bodyMetricSchema.safeParse({
      ...base,
      measuredAt: timestamp,
      weight: 0,
      unit: 'kg',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a routine item with repMin above repMax', () => {
    const result = routineItemSchema.safeParse({
      exerciseId,
      repMin: 12,
      repMax: 8,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a routine item with repMin but no repMax', () => {
    const result = routineItemSchema.safeParse({
      exerciseId,
      repMin: 8,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a workout that finishes before it starts', () => {
    const result = workoutSchema.safeParse({
      ...base,
      startedAt: '2026-12-27T18:00:00.000Z',
      finishedAt: '2026-12-27T17:59:59.000Z',
    });
    expect(result.success).toBe(false);
  });

  it('rejects an exercise whose name is only spaces', () => {
    const result = exerciseSchema.safeParse({
      ...base,
      name: '   ',
      kind: 'strength',
      muscleGroup: 'chest',
      equipment: 'bodyweight',
      loadMode: 'bodyweight',
    });
    expect(result.success).toBe(false);
  });
});

describe('workout timestamps', () => {
  it('accepts a finish that equals the start with a different fraction', () => {
    const result = workoutSchema.safeParse({
      ...base,
      startedAt: '2026-12-27T18:00:00.000Z',
      finishedAt: '2026-12-27T18:00:00Z',
    });
    expect(result.success).toBe(true);
  });
});
