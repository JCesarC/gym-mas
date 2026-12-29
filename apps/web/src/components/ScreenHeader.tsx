import type { ReactNode } from 'react';

export function ScreenHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex min-h-12 items-center justify-between gap-3">
      <h1 className="text-3xl font-semibold">{title}</h1>
      {action}
    </header>
  );
}
