import { Icon } from './Icon';

export function FilterSelect<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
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
        className="min-h-12 w-full appearance-none truncate rounded-full bg-soft pr-11 pl-4 font-medium"
      >
        <option value="">{label}</option>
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
