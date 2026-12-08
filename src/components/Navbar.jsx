import { useState } from 'react'
import Logo from './Logo'
import NotificationBell from './NotificationBell'
import { Link } from './Router'

const links = [
  { label: 'Home', to: '/home' },
  { label: 'Dishes', to: '/dishes' },
  { label: 'Surprise Me', to: '/surprise' },
  { label: 'Notebook', to: '/notebook' },
]

function Navbar({ favoritesCount, onShowFavorites, current }) {
  // Toggle state: controls the mobile menu.
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_2px_12px_rgba(48,42,37,0.06)]">
      <div className="mx-auto flex h-[75px] max-w-[1400px] items-center justify-between px-3 sm:px-8">
        <Link to="/home" aria-label="CraveFinds home">
          <Logo />
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm transition-colors hover:text-cf-orange ${current === link.to ? 'font-semibold text-cf-orange' : 'text-cf-brown'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Saved dishes counter */}
          <button
            type="button"
            onClick={onShowFavorites}
            title="Saved dishes"
            aria-label={`Saved dishes (${favoritesCount})`}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center text-[22px] text-cf-brown transition hover:scale-110 hover:text-cf-orange max-[500px]:text-lg"
          >
            <i className="fa-regular fa-heart" />
            {favoritesCount > 0 && (
              <span className="absolute -right-1 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cf-orange px-1 text-[10px] font-semibold text-white">
                {favoritesCount}
              </span>
            )}
          </button>
          <NotificationBell className="text-cf-brown max-[500px]:text-lg" />
          <Link
            to="/profile"
            title="Profile"
            aria-label="Profile"
            className="flex h-9 w-9 items-center justify-center text-[22px] text-cf-brown transition hover:scale-110 hover:text-cf-orange max-[500px]:text-lg"
          >
            <i className="fa-regular fa-circle-user" />
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[22px] text-cf-brown md:hidden"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-cf-sand bg-white px-5 pb-4 md:hidden" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-cf-sand py-3 text-sm text-cf-brown last:border-0 hover:text-cf-orange"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
