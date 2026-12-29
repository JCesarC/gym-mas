import { Navigate, useNavigate, useParams } from 'react-router';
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
        <RoutineForm
          routine={routine}
          exercises={exercises}
          onSave={async (input) => {
            await repositories.routines.update(id, input);
            void navigate('/routines', { replace: true });
          }}
        />
      )}
    </div>
  );
}
