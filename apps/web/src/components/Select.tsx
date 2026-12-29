import { Icon } from './Icon';

export function Select<T extends string>({
  label,
  options,
  value,
  onChange,
  required,
  emptyLabel,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  required?: boolean;
  emptyLabel?: string;
}) {
  return (
    <div className="relative flex min-w-0 flex-1 items-center">
      <select
        aria-label={label}
        value={value ?? ''}
        onChange={(event) =>
          onChange(
            options.find((option) => option.value === event.target.value)
              ?.value,
          )
        }
        required={required}
        className="min-h-12 w-full appearance-none truncate rounded-full bg-soft pr-11 pl-4 font-medium"
      >
        <option value="">{emptyLabel ?? label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4">
        <Icon name="expand" />
      </span>
    </div>
  );
}
