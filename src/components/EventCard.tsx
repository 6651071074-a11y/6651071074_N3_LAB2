import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { formatDate } from '../lib/format'
import { POSTERS } from '../posters'
import type { EventItem } from '../types'
import { formatCurrency, truncateText } from '../utils'
import { CalendarIcon, PinIcon } from './icons'

interface Props {
  event: EventItem
  /** Vị trí nút kéo-thả (bước dnd-kit) */
  handle?: ReactNode
  /** Nút thao tác: sửa / xóa */
  actions?: ReactNode
}

export function EventCard({ event, handle, actions }: Props) {
  const soldOut = event.seatsLeft === 0

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md">
      <img
        src={POSTERS[event.category]}
        alt={`Poster sự kiện ${event.category}: ${event.title}`}
        width={800}
        height={450}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
          {event.category}
        </span>

        <h2 className="text-base font-semibold leading-snug">
          {/* "Stretched link": ::after phủ kín thẻ để cả thẻ bấm được, vẫn chỉ có 1 liên kết cho trình đọc màn hình */}
          <Link
            to={`/item/${event.id}`}
            className="after:absolute after:inset-0 hover:underline focus-visible:underline"
          >
            {event.title}
          </Link>
        </h2>

        <p className="flex items-center gap-1.5 text-sm text-slate-600">
          <CalendarIcon />
          <span>
            {formatDate(event.date)} · {event.time}
          </span>
        </p>
        <p className="flex items-center gap-1.5 text-sm text-slate-600">
          <PinIcon />
          <span>{truncateText(`${event.venue}, ${event.city}`, 42)}</span>
        </p>
        <p className="text-sm text-slate-600">{truncateText(event.description, 90)}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-bold text-brand-700">{formatCurrency(event.price)}</span>
          {soldOut ? (
            <span className="text-sm font-semibold text-rose-700">Hết vé</span>
          ) : (
            <span className="text-sm text-slate-600">Còn {event.seatsLeft} vé</span>
          )}
        </div>
      </div>

      {(handle || actions) && (
        <div className="relative z-10 flex items-center justify-between border-t border-slate-100 px-3 py-2">
          <div>{handle}</div>
          <div className="flex gap-1">{actions}</div>
        </div>
      )}
    </article>
  )
}
