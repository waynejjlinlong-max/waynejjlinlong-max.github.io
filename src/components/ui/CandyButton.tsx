import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../Icon'

type CandyButtonProps = {
  children: ReactNode
  icon?: string
  className?: string
  variant?: 'primary' | 'container'
} & (
  | { to: string; onClick?: never; type?: never }
  | { to?: never; onClick?: () => void; type?: 'button' | 'submit' }
)

export function CandyButton({
  children,
  to,
  onClick,
  type = 'button',
  icon,
  className = '',
  variant = 'primary',
}: CandyButtonProps) {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-on-background px-6 py-3 font-display text-label-md shadow-sticker transition-all shadow-sticker-hover shadow-sticker-active ${
    variant === 'primary'
      ? 'bg-primary text-on-primary'
      : 'bg-primary-container text-on-primary-container'
  } ${className}`

  const content = (
    <>
      {children}
      {icon && <Icon name={icon} className="text-xl" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {content}
    </button>
  )
}
