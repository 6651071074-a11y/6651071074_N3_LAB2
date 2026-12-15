import { Link, NavLink } from 'react-router-dom'
import { TicketIcon } from './icons'

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-brand-700 text-white shadow">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold">
          <TicketIcon className="h-6 w-6" />
          TicketVN
        </Link>
        <nav aria-label="Điều hướng chính">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-md px-3 py-1.5 text-sm font-medium hover:bg-brand-800 ${isActive ? 'bg-brand-800' : ''}`
            }
          >
            Sự kiện
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
