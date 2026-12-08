import { useState } from 'react'
import Logo from './Logo'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Categories', href: '#categories' },
  { label: 'Dishes', href: '#dishes' },
  { label: 'Surprise Me', href: '#surprise' },
]

function Navbar({ favoritesCount, onShowFavorites }) {
  // Toggle state: controls the mobile menu.
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_2px_12px_rgba(48,42,37,0.06)]">
      <div className="mx-auto flex h-[75px] max-w-[1400px] items-center justify-between px-3 sm:px-8">
        <a href="#top" aria-label="CraveFinds home">
          <Logo />
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-cf-brown transition-colors hover:text-cf-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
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
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-cf-sand py-3 text-sm text-cf-brown last:border-0 hover:text-cf-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
