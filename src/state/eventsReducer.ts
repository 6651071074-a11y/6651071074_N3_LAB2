import type { EventInput, EventItem } from '../types'

export type EventsAction =
  | { type: 'add'; id: string; payload: EventInput }
  | { type: 'update'; payload: EventItem }
  | { type: 'delete'; id: string }
  | { type: 'reorder'; activeId: string; overId: string }
  | { type: 'book'; id: string; quantity: number }
  | { type: 'reset'; seed: EventItem[] }

export function createEventId(): string {
  return `ev-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

export function eventsReducer(state: EventItem[], action: EventsAction): EventItem[] {
  switch (action.type) {
    case 'add':
      // Sự kiện mới được đưa lên đầu danh sách
      return [{ ...action.payload, id: action.id }, ...state]

    case 'update':
      return state.map((item) => (item.id === action.payload.id ? action.payload : item))

    case 'delete':
      return state.filter((item) => item.id !== action.id)

    case 'reorder': {
      const from = state.findIndex((item) => item.id === action.activeId)
      const to = state.findIndex((item) => item.id === action.overId)
      if (from < 0 || to < 0 || from === to) return state
      const next = [...state]
      const [moved] = next.splice(from, 1)
      next.splice(to, 0, moved)
      return next
    }

    case 'book':
      return state.map((item) =>
        item.id === action.id
          ? { ...item, seatsLeft: Math.max(0, item.seatsLeft - action.quantity) }
          : item,
      )

    case 'reset':
      return action.seed

    default:
      return state
  }
}
