import { useContext } from 'react'
import { EventsContext, type EventsContextValue } from './EventsContext'

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext)
  if (!ctx) throw new Error('useEvents phải được dùng bên trong <EventsProvider>')
  return ctx
}
