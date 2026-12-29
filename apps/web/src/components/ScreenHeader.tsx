import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Icon } from './Icon';

export function ScreenHeader({
  title,
  action,
  back,
}: {
  title: string;
  action?: ReactNode;
  back?: { to: string; label: string };
}) {
  return (
    <header className="flex min-h-12 items-center justify-between gap-3">
      {back === undefined ? (
        <h1 className="text-3xl font-semibold">{title}</h1>
      ) : (
        <div className="flex items-center gap-3">
          <Link
            to={back.to}
            aria-label={back.label}
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-soft"
          >
            <Icon name="back" />
          </Link>
          <h1 className="text-3xl font-semibold">{title}</h1>
        </div>
      )}
      {action}
    </header>
  );
}
