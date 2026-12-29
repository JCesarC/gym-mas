import { Link } from 'react-router';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { ListRow } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { useRoutines } from '../db/hooks';
import { strings } from '../strings.es';

export function RoutinesScreen() {
  const routines = useRoutines();

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.nav.routines}
        action={
          <Link
            to="/routines/new"
            aria-label={strings.routines.add}
            className="flex size-12 items-center justify-center rounded-full bg-soft"
          >
            <Icon name="add" />
          </Link>
        }
      />
      {routines === undefined ? null : routines.length === 0 ? (
        <Card>
          <EmptyState
            title={strings.routines.emptyTitle}
            detail={strings.routines.emptyDetail}
          />
        </Card>
      ) : (
        <Card>
          <ul className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:[&>li:nth-child(2)]:border-t-0">
            {routines.map((routine) => (
              <ListRow
                key={routine.id}
                to={`/routines/${routine.id}`}
                title={routine.name}
                detail={strings.routines.count(routine.items.length)}
              />
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
