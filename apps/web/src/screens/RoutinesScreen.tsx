import { useState } from 'react';
import { Link } from 'react-router';
import { arrayMove } from '@dnd-kit/sortable';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { RowText } from '../components/ListRow';
import { ScreenHeader } from '../components/ScreenHeader';
import { SortableItem, SortableList } from '../components/SortableList';
import { repositories } from '../db';
import { useRoutines } from '../db/hooks';
import { strings } from '../strings.es';

export function RoutinesScreen() {
  const routines = useRoutines();
  const [order, setOrder] = useState<string[] | null>(null);
  const sorted =
    order === null
      ? (routines ?? [])
      : (routines ?? []).toSorted(
          (a, b) => order.indexOf(a.id) - order.indexOf(b.id),
        );

  function move(id: string, overId: string) {
    const ids = sorted.map((routine) => routine.id);
    const next = arrayMove(ids, ids.indexOf(id), ids.indexOf(overId));
    setOrder(next);
    repositories.routines.reorder(next).catch(() => setOrder(null));
  }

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
          <SortableList items={sorted} onMove={move}>
            {sorted.map((routine) => (
              <SortableItem
                key={routine.id}
                id={routine.id}
                name={routine.name}
                className="border-soft not-first:border-t"
              >
                <Link
                  to={`/routines/${routine.id}`}
                  className="flex min-h-16 items-center gap-3 py-2"
                >
                  <RowText
                    title={routine.name}
                    detail={strings.routines.count(routine.items.length)}
                  />
                  <Icon name="next" />
                </Link>
              </SortableItem>
            ))}
          </SortableList>
        </Card>
      )}
    </div>
  );
}
