import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon, CalendarIcon, MinusIcon, PinIcon, PlusIcon } from '../components/icons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate } from '../lib/format'
import { POSTERS } from '../posters'
import { useEvents } from '../state/useEvents'
import { useToast } from '../toast/useToast'
import { formatCurrency, validateEmail } from '../utils'
import { NotFoundPage } from './NotFoundPage'

const MAX_PER_ORDER = 10

export function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const { events, dispatch } = useEvents()
  const toast = useToast()

  const [quantity, setQuantity] = useState(1)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  const event = events.find((item) => item.id === id)
  useDocumentTitle(event ? event.title : 'Không tìm thấy sự kiện')
  if (!event) return <NotFoundPage />

  const maxQuantity = Math.min(MAX_PER_ORDER, event.seatsLeft)
  const soldOut = event.seatsLeft === 0

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!validateEmail(email)) {
      setEmailError('Email không hợp lệ, ví dụ: ban@example.com')
      return
    }
    if (quantity > event.seatsLeft) {
      toast.error(`Chỉ còn ${event.seatsLeft} vé cho sự kiện này.`)
      return
    }

    dispatch({ type: 'book', id: event.id, quantity })
    toast.success(`Đặt thành công ${quantity} vé "${event.title}". Vé điện tử đã gửi tới ${email.trim()}.`)
    setQuantity(1)
    setEmailError('')
  }

  return (
    <article>
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline">
        <ArrowLeftIcon />
        Quay lại danh sách
      </Link>

      <div className="mt-4 grid gap-8 desktop:grid-cols-3">
        <div className="desktop:col-span-2">
          <img
            src={POSTERS[event.category]}
            alt={`Poster sự kiện ${event.category}: ${event.title}`}
            width={800}
            height={450}
            className="aspect-video w-full rounded-xl object-cover ring-1 ring-slate-200"
          />
          <span className="mt-5 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
            {event.category}
          </span>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{event.title}</h1>

          <dl className="mt-4 space-y-2 text-slate-700">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Thời gian</dt>
              <CalendarIcon />
              <dd>
                {formatDate(event.date)} lúc {event.time}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Địa điểm</dt>
              <PinIcon />
              <dd>
                {event.venue}, {event.city}
              </dd>
            </div>
          </dl>

          <h2 className="mt-6 text-lg font-semibold">Giới thiệu</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{event.description}</p>
        </div>

        <aside aria-labelledby="booking-title" className="desktop:sticky desktop:top-20 desktop:self-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <h2 id="booking-title" className="text-lg font-semibold">
              Đặt vé
            </h2>
            <p className="mt-1 text-2xl font-bold text-brand-700">{formatCurrency(event.price)}</p>
            <p className="text-sm text-slate-600">
              {soldOut ? 'Đã hết vé' : `Còn ${event.seatsLeft} vé`}
            </p>

            <div className="mt-4">
              <span id="qty-label" className="block text-sm font-medium text-slate-800">
                Số lượng
              </span>
              <div className="mt-1 inline-flex items-center rounded-lg ring-1 ring-slate-300" role="group" aria-labelledby="qty-label">
                <button
                  type="button"
                  aria-label="Giảm số lượng vé"
                  disabled={soldOut || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  <MinusIcon />
                </button>
                <span className="min-w-10 text-center font-semibold" aria-live="polite">
                  {soldOut ? 0 : quantity}
                </span>
                <button
                  type="button"
                  aria-label="Tăng số lượng vé"
                  disabled={soldOut || quantity >= maxQuantity}
                  onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}
                  className="p-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  <PlusIcon />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="buyer-email" className="block text-sm font-medium text-slate-800">
                Email nhận vé
              </label>
              <input
                id="buyer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                aria-invalid={emailError ? true : undefined}
                aria-describedby={emailError ? 'buyer-email-error' : undefined}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm aria-[invalid=true]:border-rose-600"
              />
              {emailError && (
                <p id="buyer-email-error" className="mt-1 text-sm text-rose-700">
                  {emailError}
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-sm text-slate-600">Tạm tính</span>
              <span className="text-lg font-bold">{formatCurrency(event.price * (soldOut ? 0 : quantity))}</span>
            </div>

            <button
              type="submit"
              disabled={soldOut}
              className="mt-4 w-full rounded-lg bg-brand-700 px-4 py-2.5 font-semibold text-white hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {soldOut ? 'Hết vé' : 'Đặt vé ngay'}
            </button>
          </form>
        </aside>
      </div>
    </article>
  )
}
