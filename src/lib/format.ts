/** Đổi "2027-01-08" thành "08/01/2027" (không dùng Date để tránh lệch múi giờ). */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-')
  if (!year || !month || !day) return iso
  return `${day}/${month}/${year}`
}
