import { useEffect, useState } from 'react'
import { LogoBadge } from './ui/LogoBadge'

const LOADER_KEY = 'longlong-loader-seen'

export function TvLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return !sessionStorage.getItem(LOADER_KEY)
  })

  useEffect(() => {
    if (!visible) return

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(LOADER_KEY, '1')
      setVisible(false)
    }, 2200)

    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1d1a23] transition-opacity duration-700"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-scanline absolute h-24 w-full bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-20" />
      </div>
      <div className="relative flex flex-col items-center">
        <LogoBadge size="lg" />
        <p className="mt-4 font-display text-label-md tracking-widest text-surface">
          TUNING IN...
        </p>
        <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-on-surface-variant/20">
          <div className="h-full w-1/3 animate-pulse bg-primary" />
        </div>
      </div>
    </div>
  )
}
