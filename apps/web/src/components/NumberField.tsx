import type { ChangeEvent } from 'react';

export function NumberField({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number | undefined;
  min: number;
  max: number;
  onChange: (value: number | undefined) => void;
}) {
  const onInput = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target.valueAsNumber;
    onChange(Number.isNaN(input) ? undefined : input);
  };

  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        step={1}
        min={min}
        max={max}
        value={value ?? ''}
        onChange={onInput}
        className="min-h-12 w-full rounded-full bg-soft px-4"
      />
    </label>
  );
}
