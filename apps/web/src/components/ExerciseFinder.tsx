import {
  filterExercises,
  type Exercise,
  type Equipment,
  type MuscleGroup,
} from '@gymmas/core';
import { useState, type ReactNode } from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { EmptyState } from './EmptyState';
import { SearchField } from './SearchField';
import { Select } from './Select';
import { equipmentOptions, muscleGroupOptions } from '../options';
import { strings } from '../strings.es';

export function ExerciseFinder({
  exercises,
  renderRow,
}: {
  exercises: readonly Exercise[];
  renderRow: (exercise: Exercise) => ReactNode;
}) {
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

  const filtered = filterExercises(exercises, {
    query,
    muscleGroup,
    equipment,
  });

  return (
    <>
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
      <Card>
        {filtered.length === 0 ? (
          <EmptyState
            title={strings.exercises.emptyTitle}
            detail={strings.exercises.emptyDetail}
            action={
              <Button onClick={clearFilters}>{strings.exercises.clear}</Button>
            }
          />
        ) : (
          <ul className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:[&>li:nth-child(2)]:border-t-0">
            {filtered.map((exercise) => renderRow(exercise))}
          </ul>
        )}
      </Card>
    </>
  );
}
