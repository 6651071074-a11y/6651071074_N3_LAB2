import { createContext, type Dispatch } from 'react'
import type { EventItem } from '../types'
import type { EventsAction } from './eventsReducer'

export interface EventsContextValue {
  events: EventItem[]
  dispatch: Dispatch<EventsAction>
}

export const EventsContext = createContext<EventsContextValue | null>(null)
