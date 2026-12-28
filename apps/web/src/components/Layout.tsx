import { NavLink, Outlet } from 'react-router';
import { strings } from '../strings.es';

const barLinks = [
  { to: '/', label: strings.nav.today, end: true },
  { to: '/routines', label: strings.nav.routines, end: false },
  { to: '/exercises', label: strings.nav.exercises, end: false },
  { to: '/history', label: strings.nav.history, end: false },
] as const;

const linkClass =
  'flex min-h-12 items-center justify-center text-muted [aria-current=page]:text-accent [aria-current=page]:font-bold';

export function Layout() {
  return (
    <div className="flex h-dvh flex-col">
      <title>{strings.appName}</title>
      <header className="shrink-0 border-b border-surface bg-surface pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-2">
          <span className="font-semibold text-content">{strings.appName}</span>
          <NavLink to="/settings" className={`${linkClass} px-2`}>
            {strings.nav.settings}
          </NavLink>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl p-4">
          <Outlet />
        </div>
      </main>
      <nav
        aria-label={strings.nav.label}
        className="shrink-0 border-t border-surface bg-surface pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="mx-auto flex max-w-xl">
          {barLinks.map((link) => (
            <li key={link.to} className="flex-1">
              <NavLink to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
