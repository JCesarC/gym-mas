import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { Icon } from './Icon';

export function ListRow({
  to,
  title,
  detail,
  value,
}: {
  to: string;
  title: string;
  detail?: string;
  value?: ReactNode;
}) {
  return (
    <li className="border-soft not-first:border-t">
      <Link to={to} className="flex min-h-16 items-center gap-3 py-2">
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{title}</p>
          {detail !== undefined && (
            <p className="text-sm text-muted">{detail}</p>
          )}
        </div>
        {value !== undefined ? (
          <span className="font-semibold">{value}</span>
        ) : (
          <Icon name="next" />
        )}
      </Link>
    </li>
  );
}
