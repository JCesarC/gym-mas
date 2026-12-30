import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ScreenHeader } from '../components/ScreenHeader';
import { repositories } from '../db';
import { useAllExercises, useRoutine } from '../db/hooks';
import { strings } from '../strings.es';
import { RoutineForm } from './RoutineForm';

export function EditRoutineScreen() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const routine = useRoutine(id);
  const exercises = useAllExercises();
  const [confirming, setConfirming] = useState(false);

  if (routine === null) {
    return <Navigate to="/routines" replace />;
  }

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.routines.edit}
        back={{ to: '/routines', label: strings.routines.back }}
      />
      {routine === undefined || exercises === undefined ? null : (
        <>
          <RoutineForm
            initial={routine}
            exercises={exercises}
            onSave={async (input) => {
              await repositories.routines.update(id, input);
              void navigate('/routines', { replace: true });
            }}
          />
          <div className="flex flex-col gap-3 lg:flex-row lg:justify-end">
            <Button onClick={() => void navigate(`/routines/new?from=${id}`)}>
              {strings.routines.duplicate}
            </Button>
            <Button onClick={() => setConfirming(true)}>
              {strings.routines.remove}
            </Button>
          </div>
          {confirming ? (
            <ConfirmDialog
              title={strings.routines.removeTitle(routine.name)}
              confirmLabel={strings.routines.removeConfirm}
              cancelLabel={strings.routines.cancel}
              onConfirm={() => {
                void repositories.routines.remove(id);
              }}
              onCancel={() => setConfirming(false)}
            >
              <p className="text-sm text-muted">
                {strings.routines.removeDetail}
              </p>
            </ConfirmDialog>
          ) : null}
        </>
      )}
    </div>
  );
}
