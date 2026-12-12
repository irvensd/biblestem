import Link from 'next/link'
import { type MouseEventHandler, type ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps {
  href?: string
  type?: 'button' | 'submit' | 'reset'
  children: ReactNode
  variant?: Variant
  className?: string
  disabled?: boolean
  /** When `href` is set, forwarded to the underlying `Link`. */
  onClick?: MouseEventHandler<HTMLButtonElement & HTMLAnchorElement>
}

const styles: Record<Variant, string> = {
  primary: 'bg-pine-800 text-white hover:bg-pine-900',
  secondary: 'border border-pine-200 bg-white text-pine-800 hover:bg-pine-50',
  ghost: 'text-pine-900 hover:bg-pine-50',
}

export function Button({
  href,
  type = 'button',
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  onClick,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-[9px] px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${disabled ? 'pointer-events-none opacity-60' : ''} ${className}`

  if (href) {
    if (href.startsWith('mailto:') || href.startsWith('tel:')) {
      return (
        <a href={href} className={classes} aria-disabled={disabled} onClick={onClick}>
          {children}
        </a>
      )
    }
    return (
      <Link href={href} className={classes} aria-disabled={disabled} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
