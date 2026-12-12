'use client'

import Link from 'next/link'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'

export function SiteFooterProductLinks() {
  const { user, isReady } = useDemoAuth()

  const links = user
    ? [
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/study-library', label: 'Study Library' },
        { href: '/paths', label: 'Paths' },
      ]
    : [
        { href: '/studies', label: 'Bible studies' },
        { href: '/get-started', label: 'Get started' },
        { href: '/sign-in', label: 'Sign in' },
      ]

  return (
    <ul className="mt-3 space-y-2">
      {[
        ...(isReady ? links : [{ href: '/sign-in', label: 'Sign in' }]),
        { href: '/explore', label: 'Explore' },
        { href: '/arena', label: 'Apologetics Arena' },
      ].map((link) => (
        <li key={`${link.href}-${link.label}`}>
          <Link href={link.href} className="text-sm text-zinc-600 hover:text-zinc-900">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
