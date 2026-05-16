import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/constants/navigation'
import { CandyButton } from '../ui/CandyButton'
import { LogoBadge } from '../ui/LogoBadge'
import { Icon } from '../Icon'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-transparent pt-2">
      <div className="page-container mt-2 flex items-center justify-between">
        <LogoBadge />

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `font-display text-label-md transition-all hover:-translate-y-0.5 hover:text-primary ${
                  isActive
                    ? 'border-b-2 border-primary pb-1 font-bold text-primary'
                    : 'text-on-surface-variant'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CandyButton
            to="/contact"
            variant="container"
            className="hidden px-4 py-2 text-sm sm:inline-flex"
          >
            Let&apos;s Talk
          </CandyButton>

          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-on-background bg-surface-container-lowest shadow-sticker md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="page-container mt-3 flex flex-col gap-2 rounded-xl border-2 border-on-background bg-surface-container-lowest p-4 shadow-sticker-lg md:hidden"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 font-display text-label-md ${
                  isActive
                    ? 'bg-primary-fixed font-bold text-primary'
                    : 'text-on-surface-variant'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <CandyButton to="/contact" variant="container" className="mt-2 w-full">
            Let&apos;s Talk
          </CandyButton>
        </nav>
      )}
    </header>
  )
}
