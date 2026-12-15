import art from './assets/posters/art.svg'
import food from './assets/posters/food.svg'
import music from './assets/posters/music.svg'
import sport from './assets/posters/sport.svg'
import talk from './assets/posters/talk.svg'
import theater from './assets/posters/theater.svg'
import type { Category } from './types'

/** Ảnh poster tự thiết kế cho từng thể loại sự kiện. */
export const POSTERS: Record<Category, string> = {
  'Âm nhạc': music,
  'Hội thảo': talk,
  'Thể thao': sport,
  'Triển lãm': art,
  'Ẩm thực': food,
  'Sân khấu': theater,
}
