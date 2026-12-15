export const CATEGORIES = [
  'Âm nhạc',
  'Hội thảo',
  'Thể thao',
  'Triển lãm',
  'Ẩm thực',
  'Sân khấu',
] as const

export type Category = (typeof CATEGORIES)[number]

export interface EventItem {
  id: string
  title: string
  category: Category
  /** Ngày diễn ra, định dạng yyyy-mm-dd */
  date: string
  /** Giờ bắt đầu, định dạng HH:mm */
  time: string
  venue: string
  city: string
  /** Giá vé (VND) */
  price: number
  seatsLeft: number
  description: string
}

/** Dữ liệu nhập từ form (chưa có id) */
export type EventInput = Omit<EventItem, 'id'>
