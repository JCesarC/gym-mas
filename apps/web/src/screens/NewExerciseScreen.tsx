import { useNavigate } from 'react-router';
import { ScreenHeader } from '../components/ScreenHeader';
import { repositories } from '../db';
import { strings } from '../strings.es';
import { ExerciseForm } from './ExerciseForm';

export function NewExerciseScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.exercises.add}
        back={{ to: '/exercises', label: strings.exercises.back }}
      />
      <ExerciseForm
        onSave={async (input) => {
          await repositories.exercises.create(input);
          void navigate('/exercises', { replace: true });
        }}
      />
    </div>
  );
}
