import type { ToastItem, ToastKind } from './ToastContext'

const ACCENT: Record<ToastKind, string> = {
  success: 'border-l-emerald-400',
  error: 'border-l-rose-400',
  info: 'border-l-sky-400',
}

const LABEL: Record<ToastKind, string> = {
  success: 'Thành công',
  error: 'Lỗi',
  info: 'Thông báo',
}

interface Props {
  toasts: ToastItem[]
  onDismiss: (id: number) => void
}

/** Vùng hiển thị toast. Luôn tồn tại trong DOM để trình đọc màn hình đọc được nội dung mới. */
export function ToastViewport({ toasts, onDismiss }: Props) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col gap-2 sm:inset-x-auto sm:right-4 sm:w-96"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role={toast.kind === 'error' ? 'alert' : 'status'}
          className={`pointer-events-auto flex items-start gap-3 rounded-lg border-l-4 bg-slate-900 p-4 text-sm text-white shadow-lg ${ACCENT[toast.kind]}`}
        >
          <p className="flex-1">
            <span className="sr-only">{LABEL[toast.kind]}: </span>
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Đóng thông báo"
            className="rounded p-1 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4z" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}
