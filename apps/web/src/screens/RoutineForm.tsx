import {
  normalizeReps,
  type Exercise,
  type Routine,
  type RoutineItem,
} from '@gymmas/core';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ExercisePicker } from '../components/ExercisePicker';
import { IconButton } from '../components/IconButton';
import { NumberField } from '../components/NumberField';
import { strings } from '../strings.es';

export function RoutineForm({
  routine,
  exercises,
  onSave,
}: {
  routine?: Routine;
  exercises: readonly Exercise[];
  onSave: (input: Pick<Routine, 'name' | 'items'>) => Promise<void>;
}) {
  const [name, setName] = useState(routine?.name ?? '');
  const [items, setItems] = useState<RoutineItem[]>(routine?.items ?? []);
  const [picking, setPicking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  function updateItem(exerciseId: string, changes: Partial<RoutineItem>) {
    setItems((prev) =>
      prev.map((item) =>
        item.exerciseId === exerciseId ? { ...item, ...changes } : item,
      ),
    );
  }

  function addExercise(exercise: Exercise) {
    const item: RoutineItem =
      exercise.kind === 'cardio'
        ? { exerciseId: exercise.id, targetMinutes: 20 }
        : {
            exerciseId: exercise.id,
            targetSets: 3,
            repMin: 8,
            repMax: 12,
            restSec: 90,
          };
    setItems((prev) => [...prev, item]);
  }

  function removeItem(exerciseId: string) {
    setItems((prev) => prev.filter((item) => item.exerciseId !== exerciseId));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setSaveError(false);
    try {
      await onSave({ name: name.trim(), items: items.map(normalizeReps) });
    } catch {
      setSaving(false);
      setSaveError(true);
    }
  }

  const addedIds = new Set(items.map((item) => item.exerciseId));
  const available = exercises.filter(
    (exercise) => exercise.deletedAt === null && !addedIds.has(exercise.id),
  );

  return (
    <>
      <form className="flex flex-col gap-5" onSubmit={onSubmit}>
        <Card>
          <div className="flex flex-col gap-2">
            <span className="font-medium" aria-hidden="true">
              {strings.routines.name}
            </span>
            <input
              aria-label={strings.routines.name}
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={80}
              pattern=".*\S.*"
              title={strings.routines.nameHint}
              autoComplete="off"
              className="min-h-12 w-full rounded-full bg-soft px-4"
            />
          </div>
        </Card>
        <h2 className="text-lg font-semibold">{strings.routines.exercises}</h2>
        {items.length > 0 ? (
          <ul className="flex flex-col gap-3 lg:grid lg:grid-cols-2">
            {items.map((item) => {
              const exercise = exercises.find(
                (candidate) => candidate.id === item.exerciseId,
              );
              if (exercise === undefined) {
                return null;
              }
              return (
                <li key={item.exerciseId}>
                  <Card>
                    <div
                      role="group"
                      aria-label={exercise.name}
                      className="flex flex-col gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="min-w-0 flex-1 break-words font-medium">
                          {exercise.name}
                        </h3>
                        <IconButton
                          icon="remove"
                          label={strings.routines.removeExercise(exercise.name)}
                          onClick={() => removeItem(exercise.id)}
                        />
                      </div>
                      {exercise.kind === 'cardio' ? (
                        <div className="grid grid-cols-2 gap-3">
                          <NumberField
                            label={strings.routines.minutes}
                            value={item.targetMinutes}
                            min={1}
                            max={600}
                            onChange={(value) =>
                              updateItem(exercise.id, {
                                targetMinutes: value,
                              })
                            }
                          />
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-3">
                          <NumberField
                            label={strings.routines.sets}
                            value={item.targetSets}
                            min={1}
                            max={20}
                            onChange={(value) =>
                              updateItem(exercise.id, {
                                targetSets: value,
                              })
                            }
                          />
                          <NumberField
                            label={strings.routines.rest}
                            value={item.restSec}
                            min={0}
                            max={900}
                            onChange={(value) =>
                              updateItem(exercise.id, { restSec: value })
                            }
                          />
                          <NumberField
                            label={strings.routines.repMin}
                            value={item.repMin}
                            min={1}
                            max={100}
                            onChange={(value) =>
                              updateItem(exercise.id, { repMin: value })
                            }
                          />
                          <NumberField
                            label={strings.routines.repMax}
                            value={item.repMax}
                            min={1}
                            max={100}
                            onChange={(value) =>
                              updateItem(exercise.id, { repMax: value })
                            }
                          />
                        </div>
                      )}
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        ) : null}
        <Button onClick={() => setPicking(true)}>
          {strings.routines.addExercises}
        </Button>
        {saveError ? (
          <p role="alert" className="text-sm text-muted">
            {strings.routines.saveError}
          </p>
        ) : null}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={saving}
          className="lg:self-end lg:px-10"
        >
          {strings.routines.save}
        </Button>
      </form>
      {picking ? (
        <ExercisePicker
          exercises={available}
          onPick={addExercise}
          onClose={() => setPicking(false)}
        />
      ) : null}
    </>
  );
}
