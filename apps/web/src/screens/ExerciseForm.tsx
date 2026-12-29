import type {
  Equipment,
  Exercise,
  ExerciseKind,
  LoadMode,
  MuscleGroup,
  WeightUnit,
} from '@gymmas/core';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Select } from '../components/Select';
import { SegmentedControl } from '../components/SegmentedControl';
import type { NewEntity } from '../db';
import { equipmentOptions, muscleGroupOptions } from '../options';
import { strings } from '../strings.es';

const kindOptions: { value: ExerciseKind; label: string }[] = [
  { value: 'strength', label: strings.exercises.kinds.strength },
  { value: 'cardio', label: strings.exercises.kinds.cardio },
];

const loadModeOptions: { value: LoadMode; label: string }[] = [
  { value: 'total', label: strings.exercises.loadModes.total },
  { value: 'per_side', label: strings.exercises.loadModes.per_side },
  { value: 'bodyweight', label: strings.exercises.loadModes.bodyweight },
];

const unitOptions: { value: WeightUnit; label: string }[] = [
  { value: 'kg', label: strings.settings.units.kg },
  { value: 'lb', label: strings.settings.units.lb },
];

const muscleOptions = muscleGroupOptions.filter(
  (option) => option.value !== 'cardio',
);

export function ExerciseForm({
  exercise,
  onSave,
}: {
  exercise?: Exercise;
  onSave: (input: NewEntity<Exercise>) => Promise<void>;
}) {
  const [kind, setKind] = useState<ExerciseKind>(exercise?.kind ?? 'strength');
  const [name, setName] = useState(exercise?.name ?? '');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup | undefined>(
    exercise?.muscleGroup === 'cardio' ? undefined : exercise?.muscleGroup,
  );
  const [equipment, setEquipment] = useState<Equipment | undefined>(
    exercise?.equipment,
  );
  const [loadMode, setLoadMode] = useState<LoadMode>(
    exercise?.loadMode ?? 'total',
  );
  const [unit, setUnit] = useState<WeightUnit | undefined>(exercise?.unit);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const savedMuscleGroup = kind === 'cardio' ? 'cardio' : muscleGroup;
    if (equipment === undefined || savedMuscleGroup === undefined) {
      return;
    }
    setSaving(true);
    setSaveError(false);
    try {
      await onSave({
        name: name.trim(),
        kind,
        muscleGroup: savedMuscleGroup,
        equipment,
        loadMode: kind === 'cardio' ? 'total' : loadMode,
        unit: kind === 'cardio' ? undefined : unit,
      });
    } catch {
      setSaving(false);
      setSaveError(true);
    }
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={onSubmit}>
      <Card>
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
          <div className="flex flex-col gap-2">
            <span className="font-medium" aria-hidden="true">
              {strings.exercises.kind}
            </span>
            <SegmentedControl
              label={strings.exercises.kind}
              options={kindOptions}
              value={kind}
              onChange={setKind}
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-medium" aria-hidden="true">
              {strings.exercises.name}
            </span>
            <input
              aria-label={strings.exercises.name}
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={80}
              pattern=".*\S.*"
              title={strings.exercises.nameHint}
              autoComplete="off"
              className="min-h-12 w-full rounded-full bg-soft px-4"
            />
          </div>
          {kind === 'strength' ? (
            <div className="flex flex-col gap-2">
              <span className="font-medium" aria-hidden="true">
                {strings.exercises.muscleGroup}
              </span>
              <Select
                label={strings.exercises.muscleGroup}
                options={muscleOptions}
                value={muscleGroup}
                onChange={setMuscleGroup}
                required
                emptyLabel={strings.exercises.choose}
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <span className="font-medium" aria-hidden="true">
              {strings.exercises.equipment}
            </span>
            <Select
              label={strings.exercises.equipment}
              options={equipmentOptions}
              value={equipment}
              onChange={setEquipment}
              required
              emptyLabel={strings.exercises.choose}
            />
          </div>
          {kind === 'strength' ? (
            <div className="flex flex-col gap-2">
              <span className="font-medium" aria-hidden="true">
                {strings.exercises.loadMode}
              </span>
              <SegmentedControl
                label={strings.exercises.loadMode}
                options={loadModeOptions}
                value={loadMode}
                onChange={setLoadMode}
              />
              <p className="text-sm text-muted">
                {strings.exercises.loadModeDetails[loadMode]}
              </p>
            </div>
          ) : null}
          {kind === 'strength' ? (
            <div className="flex flex-col gap-2">
              <span className="font-medium" aria-hidden="true">
                {strings.exercises.unit}
              </span>
              <Select
                label={strings.exercises.unit}
                options={unitOptions}
                value={unit}
                onChange={setUnit}
                emptyLabel={strings.exercises.unitDefault}
              />
            </div>
          ) : null}
        </div>
      </Card>
      {saveError ? (
        <p role="alert" className="text-sm text-muted">
          {strings.exercises.saveError}
        </p>
      ) : null}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={saving}
        className="lg:self-end lg:px-10"
      >
        {strings.exercises.save}
      </Button>
    </form>
  );
}
