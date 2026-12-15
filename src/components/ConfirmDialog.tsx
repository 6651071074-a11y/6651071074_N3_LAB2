import { Modal } from './Modal'

interface Props {
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }: Props) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="text-slate-700">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        {/* Mặc định focus vào "Hủy" để tránh xóa nhầm khi bấm Enter */}
        <button
          type="button"
          data-autofocus
          onClick={onCancel}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100"
        >
          Hủy
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
