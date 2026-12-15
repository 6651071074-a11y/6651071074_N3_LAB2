import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /** Bắt buộc: nhãn đọc được cho nút chỉ có icon (aria-label) */
  label: string
  tone?: 'default' | 'danger'
  children: ReactNode
}

export function IconButton({ label, tone = 'default', children, className = '', ...rest }: Props) {
  const color =
    tone === 'danger' ? 'text-rose-700 hover:bg-rose-50' : 'text-slate-700 hover:bg-slate-100'

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${color} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
