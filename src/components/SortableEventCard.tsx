import type { CSSProperties, ReactNode } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { EventItem } from '../types'
import { EventCard } from './EventCard'
import { GripIcon } from './icons'

interface Props {
  event: EventItem
  actions: ReactNode
}

/** Bọc EventCard bằng useSortable của dnd-kit; chỉ nút "tay nắm" mới kích hoạt kéo. */
export function SortableEventCard({ event, actions }: Props) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: event.id })

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const handle = (
    <button
      type="button"
      ref={setActivatorNodeRef}
      {...attributes}
      {...listeners}
      aria-label={`Kéo để sắp xếp sự kiện ${event.title}`}
      title="Kéo để sắp xếp (hoặc nhấn Space rồi dùng phím mũi tên)"
      className="inline-flex h-9 w-9 cursor-grab touch-none items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 active:cursor-grabbing"
    >
      <GripIcon />
    </button>
  )

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'relative z-20 opacity-80 [&>article]:shadow-xl' : undefined}
    >
      <EventCard event={event} handle={handle} actions={actions} />
    </li>
  )
}
