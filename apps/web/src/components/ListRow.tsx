import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { Icon } from './Icon';

export function ListRow({
  to,
  title,
  detail,
  value,
  onSelect,
}: {
  to?: string;
  title: string;
  detail?: string;
  value?: ReactNode;
  onSelect?: () => void;
}) {
  const content = (
    <>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{title}</p>
        {detail !== undefined && <p className="text-sm text-muted">{detail}</p>}
      </div>
      {value !== undefined ? (
        <span className="font-semibold">{value}</span>
      ) : to !== undefined ? (
        <Icon name="next" />
      ) : onSelect !== undefined ? (
        <Icon name="add" />
      ) : null}
    </>
  );

  return (
    <li className="border-soft not-first:border-t">
      {to !== undefined ? (
        <Link to={to} className="flex min-h-16 items-center gap-3 py-2">
          {content}
        </Link>
      ) : onSelect !== undefined ? (
        <button
          type="button"
          onClick={onSelect}
          className="flex min-h-16 w-full items-center gap-3 py-2 text-left"
        >
          {content}
        </button>
      ) : (
        <div className="flex min-h-16 items-center gap-3 py-2">{content}</div>
      )}
    </li>
  );
}
