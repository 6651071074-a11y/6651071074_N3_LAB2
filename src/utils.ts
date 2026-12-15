/** Định dạng số tiền theo chuẩn Việt Nam, ví dụ 150000 -> "150.000 ₫". */
export function formatCurrency(amount: number, currency: string = 'VND'): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency }).format(amount)
}

/** Cắt chuỗi dài hơn maxLength và thêm "..." ở cuối. */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

/** Kiểm tra email cơ bản: có phần tên, dấu @, tên miền và đuôi (abc@com là không hợp lệ). */
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

/**
 * Trì hoãn gọi fn cho đến khi không còn lời gọi mới trong `delay` ms.
 * Dùng `never[]` để tuân thủ ràng buộc TypeScript nghiêm ngặt mà vẫn nhận được hàm có tham số.
 */
export function debounce<T extends (...args: never[]) => void>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout> | undefined

  const debounced = (...args: Parameters<T>): void => {
    if (timer !== undefined) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }

  return debounced as T
}
