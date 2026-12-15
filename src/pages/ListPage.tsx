import { useState } from 'react'
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
} from '@dnd-kit/core'
import { rectSortingStrategy, SortableContext, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EventActions } from '../components/EventActions'
import { EventFormModal } from '../components/EventFormModal'
import { PlusIcon } from '../components/icons'
import { SortableEventCard } from '../components/SortableEventCard'
import { SEED_EVENTS } from '../data/seed'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useEvents } from '../state/useEvents'
import { useToast } from '../toast/useToast'
import type { EventItem } from '../types'

type Dialog = { kind: 'delete'; event: EventItem } | { kind: 'reset' }

export function ListPage() {
  const { events, dispatch } = useEvents()
  const toast = useToast()
  useDocumentTitle('Sự kiện sắp diễn ra')
  // 'new' = đang thêm mới · EventItem = đang sửa · null = đóng form
  const [editing, setEditing] = useState<EventItem | 'new' | null>(null)
  const [dialog, setDialog] = useState<Dialog | null>(null)

  // distance: 6 -> phải kéo ≥ 6px mới tính là kéo, để bấm nút/liên kết vẫn hoạt động bình thường
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const titleOf = (id: string | number) => events.find((item) => item.id === id)?.title ?? 'sự kiện'

  // Thông báo tiếng Việt cho trình đọc màn hình khi kéo-thả
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Đã nhấc "${titleOf(active.id)}".`,
    onDragOver: ({ active, over }) =>
      over ? `"${titleOf(active.id)}" đang ở trên vị trí của "${titleOf(over.id)}".` : undefined,
    onDragEnd: ({ active, over }) =>
      over ? `Đã thả "${titleOf(active.id)}" vào vị trí của "${titleOf(over.id)}".` : `Đã thả "${titleOf(active.id)}".`,
    onDragCancel: ({ active }) => `Đã hủy kéo "${titleOf(active.id)}".`,
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    dispatch({ type: 'reorder', activeId: String(active.id), overId: String(over.id) })
    toast.info('Đã cập nhật thứ tự sự kiện.')
  }

  const confirmDialog = () => {
    if (!dialog) return
    if (dialog.kind === 'delete') {
      dispatch({ type: 'delete', id: dialog.event.id })
      toast.success(`Đã xóa sự kiện "${dialog.event.title}".`)
    } else {
      dispatch({ type: 'reset', seed: SEED_EVENTS })
      toast.info('Đã khôi phục dữ liệu mẫu.')
    }
    setDialog(null)
  }

  return (
    <section aria-labelledby="list-title">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 id="list-title" className="text-2xl font-bold sm:text-3xl">
            Sự kiện sắp diễn ra
          </h1>
          <p className="mt-1 text-slate-600">
            {events.length} sự kiện · Kéo biểu tượng ⋮⋮ ở cuối thẻ để sắp xếp thứ tự
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setDialog({ kind: 'reset' })}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100"
          >
            Khôi phục dữ liệu mẫu
          </button>
          <button
            type="button"
            onClick={() => setEditing('new')}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
          >
            <PlusIcon className="h-4 w-4" />
            Thêm sự kiện
          </button>
        </div>
      </div>

      {events.length === 0 ? (
        <p className="rounded-lg bg-white p-8 text-center text-slate-600 ring-1 ring-slate-200">
          Chưa có sự kiện nào. Hãy thêm sự kiện mới hoặc khôi phục dữ liệu mẫu.
        </p>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          accessibility={{
            announcements,
            screenReaderInstructions: {
              draggable:
                'Để sắp xếp, nhấn Space hoặc Enter để nhấc sự kiện, dùng phím mũi tên để di chuyển, nhấn Space để thả hoặc Esc để hủy.',
            },
          }}
        >
          <SortableContext items={events.map((item) => item.id)} strategy={rectSortingStrategy}>
            {/* < 640px: 1 cột · 640–1024px: 2 cột · > 1024px: 3 cột */}
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 desktop:grid-cols-3">
              {events.map((event) => (
                <SortableEventCard
                  key={event.id}
                  event={event}
                  actions={
                    <EventActions
                      event={event}
                      onEdit={setEditing}
                      onDelete={(target) => setDialog({ kind: 'delete', event: target })}
                    />
                  }
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      )}

      {editing && (
        <EventFormModal
          key={editing === 'new' ? 'new' : editing.id}
          event={editing === 'new' ? undefined : editing}
          onClose={() => setEditing(null)}
        />
      )}

      {dialog && (
        <ConfirmDialog
          title={dialog.kind === 'delete' ? 'Xóa sự kiện?' : 'Khôi phục dữ liệu mẫu?'}
          message={
            dialog.kind === 'delete'
              ? `Bạn có chắc muốn xóa "${dialog.event.title}"? Thao tác này không thể hoàn tác.`
              : 'Toàn bộ thay đổi của bạn (thêm, sửa, xóa, thứ tự) sẽ bị thay bằng 25 sự kiện mẫu ban đầu.'
          }
          confirmLabel={dialog.kind === 'delete' ? 'Xóa' : 'Khôi phục'}
          onConfirm={confirmDialog}
          onCancel={() => setDialog(null)}
        />
      )}
    </section>
  )
}
