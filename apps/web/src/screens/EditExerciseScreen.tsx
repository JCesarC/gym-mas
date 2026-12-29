import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ScreenHeader } from '../components/ScreenHeader';
import { repositories } from '../db';
import { useExercise, useRoutinesWithExercise } from '../db/hooks';
import { strings } from '../strings.es';
import { ExerciseForm } from './ExerciseForm';

export function EditExerciseScreen() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const exercise = useExercise(id);
  const routines = useRoutinesWithExercise(id);
  const [confirming, setConfirming] = useState(false);

  if (exercise === null) {
    return <Navigate to="/exercises" replace />;
  }

  if (exercise === undefined || routines === undefined) {
    return (
      <div className="flex flex-col gap-5">
        <ScreenHeader
          title={strings.exercises.edit}
          back={{ to: '/exercises', label: strings.exercises.back }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.exercises.edit}
        back={{ to: '/exercises', label: strings.exercises.back }}
      />
      <ExerciseForm
        exercise={exercise}
        onSave={async (input) => {
          await repositories.exercises.update(id, input);
          void navigate('/exercises', { replace: true });
        }}
      />
      <Button
        onClick={() => setConfirming(true)}
        className="lg:self-end lg:px-10"
      >
        {strings.exercises.remove}
      </Button>
      {confirming ? (
        <ConfirmDialog
          title={strings.exercises.removeTitle(exercise.name)}
          confirmLabel={strings.exercises.removeConfirm}
          cancelLabel={strings.exercises.cancel}
          onConfirm={() => {
            void repositories.exercises.remove(id);
          }}
          onCancel={() => setConfirming(false)}
        >
          {routines.length === 0 ? null : (
            <>
              <p className="text-sm text-muted">
                {strings.exercises.removeRoutines}
              </p>
              <ul className="list-disc pl-5">
                {routines.map((routine) => (
                  <li key={routine.id}>{routine.name}</li>
                ))}
              </ul>
            </>
          )}
          <p className="text-sm text-muted">{strings.exercises.removeDetail}</p>
        </ConfirmDialog>
      ) : null}
    </div>
  );
}
