import { useNavigate } from 'react-router';
import { ScreenHeader } from '../components/ScreenHeader';
import { repositories } from '../db';
import { useAllExercises } from '../db/hooks';
import { strings } from '../strings.es';
import { RoutineForm } from './RoutineForm';

export function NewRoutineScreen() {
  const navigate = useNavigate();
  const exercises = useAllExercises();

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.routines.add}
        back={{ to: '/routines', label: strings.routines.back }}
      />
      {exercises === undefined ? null : (
        <RoutineForm
          exercises={exercises}
          onSave={async (input) => {
            await repositories.routines.add(input);
            void navigate('/routines', { replace: true });
          }}
        />
      )}
    </div>
  );
}
