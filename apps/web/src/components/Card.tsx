import type { ReactNode } from 'react';

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-3xl bg-surface p-4">{children}</div>;
}
