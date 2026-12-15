import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <section className="py-16 text-center">
      <p className="text-5xl font-bold text-brand-700">404</p>
      <h1 className="mt-3 text-2xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-2 text-slate-600">Sự kiện hoặc đường dẫn bạn tìm không tồn tại.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
      >
        Về danh sách sự kiện
      </Link>
    </section>
  )
}
