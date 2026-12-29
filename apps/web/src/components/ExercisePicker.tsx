import type { Exercise } from '@gymmas/core';
import { useId } from 'react';
import { Button } from './Button';
import { Dialog } from './Dialog';
import { ExerciseFinder } from './ExerciseFinder';
import { ListRow } from './ListRow';
import { strings } from '../strings.es';

function exerciseDetail(exercise: Exercise): string {
  const group = strings.muscleGroups[exercise.muscleGroup];
  const equipment = strings.equipment[exercise.equipment];
  return `${group} · ${equipment}`;
}

export function ExercisePicker({
  exercises,
  onPick,
  onClose,
}: {
  exercises: readonly Exercise[];
  onPick: (exercise: Exercise) => void;
  onClose: () => void;
}) {
  const titleId = useId();

  return (
    <Dialog
      labelledBy={titleId}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background p-0 text-content backdrop:bg-black/50 lg:m-auto lg:h-[80dvh] lg:max-w-3xl lg:rounded-3xl"
      onCancel={onClose}
    >
      <>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-background px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-5">
          <h2 id={titleId} className="text-2xl font-semibold">
            {strings.routines.addExercises}
          </h2>
          <Button variant="primary" onClick={onClose}>
            {strings.routines.done}
          </Button>
        </div>
        <div className="px-5 pb-5">
          {exercises.length === 0 ? (
            <p className="text-muted">{strings.routines.allAdded}</p>
          ) : (
            <ExerciseFinder
              exercises={exercises}
              renderRow={(exercise) => (
                <ListRow
                  key={exercise.id}
                  title={exercise.name}
                  detail={exerciseDetail(exercise)}
                  onSelect={() => onPick(exercise)}
                />
              )}
            />
          )}
        </div>
      </>
    </Dialog>
  );
}
