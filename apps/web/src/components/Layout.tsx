import { NavLink, Outlet, useLocation } from 'react-router';
import { strings } from '../strings.es';
import { Icon, type IconName } from './Icon';

const barLinks: ReadonlyArray<{
  to: string;
  label: string;
  icon: IconName;
  end: boolean;
}> = [
  { to: '/', label: strings.nav.today, icon: 'today', end: true },
  {
    to: '/routines',
    label: strings.nav.routines,
    icon: 'routines',
    end: false,
  },
  {
    to: '/exercises',
    label: strings.nav.exercises,
    icon: 'exercises',
    end: false,
  },
  { to: '/history', label: strings.nav.history, icon: 'history', end: false },
];

const linkClass =
  'group flex min-h-20 flex-col items-center justify-center gap-1 text-sm text-muted aria-[current=page]:font-semibold aria-[current=page]:text-primary lg:min-h-12 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-full lg:px-4 lg:text-base lg:aria-[current=page]:bg-soft';

export function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="flex h-dvh flex-col-reverse lg:flex-row">
      <title>{strings.appName}</title>
      <nav
        aria-label={strings.nav.label}
        className="shrink-0 rounded-t-3xl bg-surface pb-[env(safe-area-inset-bottom)] lg:w-60 lg:rounded-none lg:rounded-r-3xl lg:p-4"
      >
        <p className="hidden px-4 py-5 text-2xl font-semibold lg:block">
          {strings.appName}
        </p>
        <ul className="mx-auto flex max-w-xl lg:mx-0 lg:flex-col lg:gap-2">
          {barLinks.map((link) => (
            <li key={link.to} className="flex-1">
              <NavLink to={link.to} end={link.end} className={linkClass}>
                <span className="rounded-full px-5 py-1 group-aria-[current=page]:bg-soft lg:p-0">
                  <Icon name={link.icon} />
                </span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <main
        key={pathname}
        className="flex-1 overflow-y-auto pt-[env(safe-area-inset-top)]"
      >
        <div className="mx-auto max-w-xl p-5 lg:max-w-5xl lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
