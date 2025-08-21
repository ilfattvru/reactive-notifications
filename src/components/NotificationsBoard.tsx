import * as React from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Box } from '@mui/material';
import type { NotificationItem } from '../types';
import NotificationItemCard from './NotificationItemCard';

const SortableRow = React.memo(function SortableRow({
  item,
  onRead,
  onShowReason,
}: {
  item: NotificationItem;
  onRead: (id: string) => void;
  onShowReason: (item: NotificationItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    touchAction: 'none',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Box sx={{ opacity: isDragging ? 0.5 : 1 }}>
        <NotificationItemCard item={item} onRead={onRead} onShowReason={onShowReason} />
      </Box>
    </div>
  );
});

type Props = {
  items: NotificationItem[];
  onRead: (id: string) => void;
  onShowReason: (item: NotificationItem) => void;
  onReorder: (oldIndex: number, newIndex: number) => void;
};

export default function NotificationsBoard({ items, onRead, onShowReason, onReorder }: Props) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const ids = React.useMemo(() => items.map(i => i.id), [items]);

  const onReadStable = React.useCallback((id: string) => onRead(id), [onRead]);
  const onShowReasonStable = React.useCallback((it: NotificationItem) => onShowReason(it), [onShowReason]);

  const onDragEnd = React.useCallback((e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex(i => i.id === active.id);
    const newIndex = items.findIndex(i => i.id === over.id);
    if (oldIndex >= 0 && newIndex >= 0) onReorder(oldIndex, newIndex);
  }, [items, onReorder]);

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {items.map(item => (
            <SortableRow
              key={item.id}
              item={item}
              onRead={onReadStable}
              onShowReason={onShowReasonStable}
            />
          ))}
        </Box>
      </SortableContext>
    </DndContext>
  );
}
