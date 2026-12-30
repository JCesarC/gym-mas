import { type Exercise, type RoutineItem } from '@gymmas/core';
import { useRef, useState } from 'react';
import { formatTargets } from '../format';
import { strings } from '../strings.es';
import { Button } from './Button';
import { Icon } from './Icon';
import { RowText } from './ListRow';
import { NumberField } from './NumberField';

export function RoutineItemCard({
  exercise,
  item,
  onChange,
  onRemove,
}: {
  exercise: Exercise;
  item: RoutineItem;
  onChange: (changes: Partial<RoutineItem>) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);

  function toggle() {
    // A hidden invalid field would block the save without a message.
    const inputs = groupRef.current?.querySelectorAll('input') ?? [];
    if ([...inputs].every((input) => input.reportValidity())) {
      setOpen(!open);
    }
  }

  return (
    <div ref={groupRef} role="group" aria-label={exercise.name}>
      <button
        type="button"
        aria-expanded={open}
        onClick={toggle}
        className="flex min-h-16 w-full items-center gap-3 py-2 pr-2 text-left"
      >
        <RowText title={exercise.name} detail={formatTargets(item)} wrap />
        <span className={open ? 'rotate-180' : undefined}>
          <Icon name="expand" />
        </span>
      </button>
      {open ? (
        <div className="flex flex-col gap-3 pr-2 pb-3">
          <div className="grid grid-cols-2 gap-3">
            {exercise.kind === 'cardio' ? (
              <NumberField
                label={strings.routines.minutes}
                value={item.targetMinutes}
                min={1}
                max={600}
                onChange={(value) => onChange({ targetMinutes: value })}
              />
            ) : (
              <>
                <NumberField
                  label={strings.routines.sets}
                  value={item.targetSets}
                  min={1}
                  max={20}
                  onChange={(value) => onChange({ targetSets: value })}
                />
                <NumberField
                  label={strings.routines.rest}
                  value={item.restSec}
                  min={0}
                  max={900}
                  onChange={(value) => onChange({ restSec: value })}
                />
                <NumberField
                  label={strings.routines.repMin}
                  value={item.repMin}
                  min={1}
                  max={100}
                  onChange={(value) => onChange({ repMin: value })}
                />
                <NumberField
                  label={strings.routines.repMax}
                  value={item.repMax}
                  min={1}
                  max={100}
                  onChange={(value) => onChange({ repMax: value })}
                />
              </>
            )}
          </div>
          <Button onClick={onRemove}>
            {strings.routines.removeExercise(exercise.name)}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
