import {
  resolveExerciseUnit,
  type Exercise,
  type Preferences,
  type WeightUnit,
} from '@gymmas/core';
import { Link } from 'react-router';
import { ExerciseFinder } from '../components/ExerciseFinder';
import { Icon } from '../components/Icon';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { useExercises, useLastWeights, usePreferences } from '../db/hooks';
import { formatWeight } from '../format';
import { strings } from '../strings.es';

function lastWeightValue(
  exercise: Exercise,
  lastWeight: { weight: number; unit: WeightUnit } | undefined,
  preferences: Preferences,
): string | undefined {
  if (lastWeight === undefined) return undefined;
  const unit = resolveExerciseUnit(exercise, preferences);
  const text = formatWeight(lastWeight.weight, lastWeight.unit, unit);
  if (exercise.loadMode !== 'bodyweight') return text;
  return lastWeight.weight === 0 ? undefined : `+ ${text}`;
}

export function ExercisesScreen() {
  const exercises = useExercises();
  const lastWeights = useLastWeights();
  const preferences = usePreferences();

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.nav.exercises}
        action={
          <Link
            to="/exercises/new"
            aria-label={strings.exercises.add}
            className="flex size-12 items-center justify-center rounded-full bg-soft"
          >
            <Icon name="add" />
          </Link>
        }
      />
      {exercises === undefined ||
      lastWeights === undefined ||
      preferences === undefined ? null : (
        <ExerciseFinder
          exercises={exercises}
          renderRow={(exercise) => {
            const lastWeight = lastWeights.get(exercise.id);
            return (
              <ListRow
                key={exercise.id}
                to={`/exercises/${exercise.id}`}
                title={exercise.name}
                detail={`${strings.muscleGroups[exercise.muscleGroup]} · ${strings.equipment[exercise.equipment]}`}
                value={lastWeightValue(exercise, lastWeight, preferences)}
              />
            );
          }}
        />
      )}
    </div>
  );
}
