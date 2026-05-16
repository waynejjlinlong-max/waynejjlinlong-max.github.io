import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/constants/navigation'

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-on-background bg-surface-container">
      <div className="page-container flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="font-display text-display text-primary">Longlong</div>

        <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `text-body-md transition-colors hover:text-secondary ${
                  isActive ? 'text-primary underline' : 'text-on-surface-variant'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <p className="text-body-md text-on-surface-variant">
          © {new Date().getFullYear()} Longlong
        </p>
      </div>
    </footer>
  )
}
