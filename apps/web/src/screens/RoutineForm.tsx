import {
  normalizeReps,
  type Exercise,
  type Routine,
  type RoutineItem,
} from '@gymmas/core';
import { arrayMove } from '@dnd-kit/sortable';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ExercisePicker } from '../components/ExercisePicker';
import { RoutineItemCard } from '../components/RoutineItemCard';
import { SortableItem, SortableList } from '../components/SortableList';
import { strings } from '../strings.es';

export function RoutineForm({
  initial,
  exercises,
  onSave,
}: {
  initial?: Pick<Routine, 'name' | 'items'>;
  exercises: readonly Exercise[];
  onSave: (input: Pick<Routine, 'name' | 'items'>) => Promise<void>;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [items, setItems] = useState<RoutineItem[]>(initial?.items ?? []);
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

  function moveItem(id: string, overId: string) {
    setItems((prev) =>
      arrayMove(
        prev,
        prev.findIndex((item) => item.exerciseId === id),
        prev.findIndex((item) => item.exerciseId === overId),
      ),
    );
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

  const rows = items.flatMap((item) => {
    const exercise = exercises.find(
      (candidate) => candidate.id === item.exerciseId,
    );
    return exercise === undefined ? [] : [{ item, exercise }];
  });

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
        {rows.length > 0 ? (
          <Card>
            <SortableList
              items={rows.map(({ exercise }) => exercise)}
              onMove={moveItem}
            >
              {rows.map(({ item, exercise }) => (
                <SortableItem
                  key={exercise.id}
                  id={exercise.id}
                  name={exercise.name}
                  className="border-soft not-first:border-t"
                >
                  <RoutineItemCard
                    exercise={exercise}
                    item={item}
                    onChange={(changes) => updateItem(exercise.id, changes)}
                    onRemove={() => removeItem(exercise.id)}
                  />
                </SortableItem>
              ))}
            </SortableList>
          </Card>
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
