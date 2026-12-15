import type { EventItem } from '../types'

const STORAGE_KEY = 'ticketvn-events-v1'

/** Đọc danh sách sự kiện từ localStorage; nếu chưa có hoặc dữ liệu hỏng thì dùng seed. */
export function loadEvents(seed: EventItem[]): EventItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return seed
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as EventItem[]) : seed
  } catch {
    return seed
  }
}

export function saveEvents(events: EventItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  } catch {
    // Bỏ qua lỗi (hết dung lượng / chế độ riêng tư) – ứng dụng vẫn chạy bằng state trong bộ nhớ
  }
}
