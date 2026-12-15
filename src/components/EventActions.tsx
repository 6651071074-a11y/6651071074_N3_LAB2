import type { EventItem } from '../types'
import { IconButton } from './IconButton'
import { PencilIcon, TrashIcon } from './icons'

interface Props {
  event: EventItem
  onEdit: (event: EventItem) => void
  onDelete: (event: EventItem) => void
}

export function EventActions({ event, onEdit, onDelete }: Props) {
  return (
    <>
      <IconButton label={`Sửa sự kiện ${event.title}`} onClick={() => onEdit(event)}>
        <PencilIcon />
      </IconButton>
      <IconButton label={`Xóa sự kiện ${event.title}`} tone="danger" onClick={() => onDelete(event)}>
        <TrashIcon />
      </IconButton>
    </>
  )
}
