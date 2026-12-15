import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { SEED_EVENTS } from '../data/seed'
import { EventsContext } from './EventsContext'
import { eventsReducer } from './eventsReducer'
import { loadEvents, saveEvents } from './storage'

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, dispatch] = useReducer(eventsReducer, SEED_EVENTS, loadEvents)

  // Mỗi lần danh sách thay đổi (thêm/sửa/xóa/kéo-thả/đặt vé) đều lưu lại vào localStorage
  useEffect(() => {
    saveEvents(events)
  }, [events])

  const value = useMemo(() => ({ events, dispatch }), [events])

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>
}
