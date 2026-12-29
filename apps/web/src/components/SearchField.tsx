import { Icon } from './Icon';

export function SearchField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex min-h-13 items-center gap-2 rounded-full bg-surface px-4 focus-within:outline-2 focus-within:outline-primary">
      <Icon name="search" />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-13 outline-none min-w-0 flex-1"
      />
    </div>
  );
}
