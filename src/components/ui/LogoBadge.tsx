import { Link } from 'react-router-dom'

interface LogoBadgeProps {
  size?: 'sm' | 'lg'
}

export function LogoBadge({ size = 'sm' }: LogoBadgeProps) {
  const sizeClass =
    size === 'lg'
      ? 'h-24 w-24 text-display'
      : 'h-12 w-12 text-display text-2xl md:text-3xl'

  return (
    <Link
      to="/"
      className={`font-display flex shrink-0 items-center justify-center rounded-full border-2 border-on-background bg-tertiary text-on-tertiary shadow-sticker transition-transform hover:-translate-y-0.5 ${sizeClass}`}
      aria-label="Longlong home"
    >
      L
    </Link>
  )
}
