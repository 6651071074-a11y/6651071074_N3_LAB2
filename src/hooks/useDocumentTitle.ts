import { useEffect } from 'react'

/** Đặt tiêu đề tab trình duyệt cho từng trang (giúp người dùng trình đọc màn hình biết đang ở trang nào). */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} | TicketVN`
  }, [title])
}
