import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
  type UniqueIdentifier,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import type { ReactNode } from 'react';
import { strings } from '../strings.es';
import { Icon } from './Icon';

const verticalOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 });

export function SortableList({
  items,
  onMove,
  className,
  children,
}: {
  items: readonly { id: string; name: string }[];
  onMove: (id: string, overId: string) => void;
  className?: string;
  children: ReactNode;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function nameOf(id: UniqueIdentifier) {
    return items.find((item) => item.id === id)?.name ?? '';
  }

  function describePosition(
    id: UniqueIdentifier,
    overId: UniqueIdentifier | undefined,
  ) {
    const index = items.findIndex((item) => item.id === overId);
    return index === -1
      ? undefined
      : strings.sort.position(nameOf(id), index + 1, items.length);
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    if (over !== null && over.id !== active.id) {
      onMove(String(active.id), String(over.id));
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[verticalOnly]}
      onDragEnd={onDragEnd}
      accessibility={{
        screenReaderInstructions: { draggable: strings.sort.instructions },
        announcements: {
          onDragStart: ({ active }) => strings.sort.lifted(nameOf(active.id)),
          onDragOver: ({ active, over }) =>
            describePosition(active.id, over?.id),
          onDragEnd: ({ active, over }) =>
            describePosition(active.id, over?.id),
          onDragCancel: ({ active }) =>
            strings.sort.cancelled(nameOf(active.id)),
        },
      }}
    >
      <SortableContext
        items={items.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className={className}>{children}</ul>
      </SortableContext>
    </DndContext>
  );
}

export function SortableItem({
  id,
  name,
  className,
  children,
}: {
  id: string;
  name: string;
  className?: string;
  children: ReactNode;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <li
      ref={setNodeRef}
      style={{
        transform:
          transform === null
            ? undefined
            : `translate3d(0, ${transform.y}px, 0)`,
        transition,
      }}
      className={`${className ?? ''}${isDragging ? ' relative z-10 rounded-3xl bg-surface outline-2 outline-primary' : ''}`}
    >
      <div className="flex items-start gap-1">
        <button
          {...attributes}
          {...listeners}
          ref={setActivatorNodeRef}
          type="button"
          aria-label={strings.sort.handle(name)}
          aria-roledescription={strings.sort.role}
          className="flex h-16 w-12 shrink-0 cursor-grab touch-none items-center justify-center rounded-full text-muted active:cursor-grabbing"
        >
          <Icon name="drag" />
        </button>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </li>
  );
}
