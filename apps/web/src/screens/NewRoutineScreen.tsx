import { useNavigate, useSearchParams } from 'react-router';
import { ScreenHeader } from '../components/ScreenHeader';
import { repositories } from '../db';
import { useAllExercises, useRoutine } from '../db/hooks';
import { strings } from '../strings.es';
import { RoutineForm } from './RoutineForm';

export function NewRoutineScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const exercises = useAllExercises();
  const source = useRoutine(params.get('from') ?? '');

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.routines.add}
        back={{ to: '/routines', label: strings.routines.back }}
      />
      {exercises === undefined || source === undefined ? null : (
        <RoutineForm
          exercises={exercises}
          initial={
            source === null
              ? undefined
              : {
                  name: strings.routines.copyName(source.name),
                  items: source.items,
                }
          }
          onSave={async (input) => {
            await repositories.routines.add(input);
            void navigate('/routines', { replace: true });
          }}
        />
      )}
    </div>
  );
}
