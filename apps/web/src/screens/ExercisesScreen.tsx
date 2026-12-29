import {
  filterExercises,
  resolveExerciseUnit,
  type Exercise,
  type Equipment,
  type MuscleGroup,
  type Preferences,
  type WeightUnit,
} from '@gymmas/core';
import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { SearchField } from '../components/SearchField';
import { Select } from '../components/Select';
import { useExercises, useLastWeights, usePreferences } from '../db/hooks';
import { formatWeight } from '../format';
import { equipmentOptions, muscleGroupOptions } from '../options';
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
      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="lg:flex-1">
          <SearchField
            label={strings.exercises.search}
            value={query}
            onChange={setQuery}
          />
        </div>
        <div className="flex gap-3 lg:flex-1">
          <Select
            label={strings.exercises.muscleGroup}
            options={muscleGroupOptions}
            value={muscleGroup}
            onChange={setMuscleGroup}
          />
          <Select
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
            <ul className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:[&>li:nth-child(2)]:border-t-0">
              {filtered.map((exercise) => {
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
              })}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
