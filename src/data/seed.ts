import type { EventItem } from '../types'
import raw from './data.json'

/** Dữ liệu mẫu ban đầu (25 sự kiện) – được dùng khi localStorage còn trống hoặc khi khôi phục. */
export const SEED_EVENTS = raw as EventItem[]
