import { useState, type FormEvent } from 'react'
import { CATEGORIES, type Category, type EventInput, type EventItem } from '../types'
import { createEventId } from '../state/eventsReducer'
import { useEvents } from '../state/useEvents'
import { useToast } from '../toast/useToast'
import { Modal } from './Modal'

interface Props {
  event?: EventItem
  onClose: () => void
}

const EMPTY_FORM: EventInput = {
  title: '',
  category: 'Âm nhạc',
  date: '',
  time: '19:00',
  venue: '',
  city: 'TP. Hồ Chí Minh',
  price: 0,
  seatsLeft: 100,
  description: '',
}

export function EventFormModal({ event, onClose }: Props) {
  const { dispatch } = useEvents()
  const toast = useToast()
  const [form, setForm] = useState<EventInput>(() => event ? {
    title: event.title,
    category: event.category,
    date: event.date,
    time: event.time,
    venue: event.venue,
    city: event.city,
    price: event.price,
    seatsLeft: event.seatsLeft,
    description: event.description,
  } : EMPTY_FORM)
  const [error, setError] = useState('')

  const update = <K extends keyof EventInput>(key: K, value: EventInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.title.trim() || !form.date || !form.time || !form.venue.trim() || !form.city.trim() || !form.description.trim()) {
      setError('Vui lòng điền đầy đủ các thông tin bắt buộc.')
      return
    }
    if (!Number.isFinite(form.price) || form.price < 0 || !Number.isInteger(form.seatsLeft) || form.seatsLeft < 0) {
      setError('Giá vé và số vé phải là số hợp lệ, không âm; số vé phải là số nguyên.')
      return
    }

    if (event) {
      dispatch({ type: 'update', payload: { ...form, id: event.id } })
      toast.success(`Đã cập nhật sự kiện "${form.title.trim()}".`)
    } else {
      dispatch({ type: 'add', id: createEventId(), payload: { ...form, title: form.title.trim(), venue: form.venue.trim(), city: form.city.trim(), description: form.description.trim() } })
      toast.success(`Đã thêm sự kiện "${form.title.trim()}".`)
    }
    onClose()
  }

  return (
    <Modal title={event ? 'Chỉnh sửa sự kiện' : 'Thêm sự kiện mới'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="event-title" className="mb-1 block text-sm font-medium">Tên sự kiện *</label>
          <input id="event-title" data-autofocus required value={form.title} onChange={(e) => update('title', e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="event-category" className="mb-1 block text-sm font-medium">Thể loại *</label>
            <select id="event-category" value={form.category} onChange={(e) => update('category', e.target.value as Category)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
              {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="event-date" className="mb-1 block text-sm font-medium">Ngày diễn ra *</label>
            <input id="event-date" type="date" required value={form.date} onChange={(e) => update('date', e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="event-time" className="mb-1 block text-sm font-medium">Giờ bắt đầu *</label>
            <input id="event-time" type="time" required value={form.time} onChange={(e) => update('time', e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="event-price" className="mb-1 block text-sm font-medium">Giá vé (VND) *</label>
            <input id="event-price" type="number" min="0" step="1000" required value={form.price} onChange={(e) => update('price', Number(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="event-seats" className="mb-1 block text-sm font-medium">Số vé còn lại *</label>
            <input id="event-seats" type="number" min="0" step="1" required value={form.seatsLeft} onChange={(e) => update('seatsLeft', Number(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <div>
            <label htmlFor="event-city" className="mb-1 block text-sm font-medium">Tỉnh / thành phố *</label>
            <input id="event-city" required value={form.city} onChange={(e) => update('city', e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
        </div>
        <div>
          <label htmlFor="event-venue" className="mb-1 block text-sm font-medium">Địa điểm *</label>
          <input id="event-venue" required value={form.venue} onChange={(e) => update('venue', e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </div>
        <div>
          <label htmlFor="event-description" className="mb-1 block text-sm font-medium">Mô tả *</label>
          <textarea id="event-description" required rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </div>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100">Hủy</button>
          <button type="submit" className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">{event ? 'Lưu thay đổi' : 'Thêm sự kiện'}</button>
        </div>
      </form>
    </Modal>
  )
}
