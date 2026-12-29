import {
  equipmentSchema,
  filterExercises,
  muscleGroupSchema,
  resolveExerciseUnit,
  type Exercise,
  type Equipment,
  type MuscleGroup,
  type Preferences,
  type WeightUnit,
} from '@gymmas/core';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { FilterSelect } from '../components/FilterSelect';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { SearchField } from '../components/SearchField';
import { useExercises, useLastWeights, usePreferences } from '../db/hooks';
import { formatWeight } from '../format';
import { strings } from '../strings.es';

const muscleGroupOptions = muscleGroupSchema.options.map((value) => ({
  value,
  label: strings.muscleGroups[value],
}));

const equipmentOptions = equipmentSchema.options.map((value) => ({
  value,
  label: strings.equipment[value],
}));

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
  const [query, setQuery] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup | undefined>(
    undefined,
  );
  const [equipment, setEquipment] = useState<Equipment | undefined>(undefined);

  const clearFilters = () => {
    setQuery('');
    setMuscleGroup(undefined);
    setEquipment(undefined);
  };

  const filtered =
    exercises === undefined
      ? []
      : filterExercises(exercises, { query, muscleGroup, equipment });

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader title={strings.nav.exercises} />
      <div className="flex flex-col gap-3">
        <SearchField
          label={strings.exercises.search}
          value={query}
          onChange={setQuery}
        />
        <div className="flex gap-3">
          <FilterSelect
            label={strings.exercises.muscleGroup}
            options={muscleGroupOptions}
            value={muscleGroup}
            onChange={setMuscleGroup}
          />
          <FilterSelect
            label={strings.exercises.equipment}
            options={equipmentOptions}
            value={equipment}
            onChange={setEquipment}
          />
        </div>
      </div>
      {exercises === undefined ||
      lastWeights === undefined ||
      preferences === undefined ? null : (
        <Card>
          {filtered.length === 0 ? (
            <EmptyState
              title={strings.exercises.emptyTitle}
              detail={strings.exercises.emptyDetail}
              action={
                <Button onClick={clearFilters}>
                  {strings.exercises.clear}
                </Button>
              }
            />
          ) : (
            <ul>
              {filtered.map((exercise) => {
                const lastWeight = lastWeights.get(exercise.id);
                return (
                  <ListRow
                    key={exercise.id}
                    title={exercise.name}
                    detail={`${strings.muscleGroups[exercise.muscleGroup]} · ${strings.equipment[exercise.equipment]}`}
                    value={lastWeightValue(exercise, lastWeight, preferences)}
                  />
                );
              })}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
