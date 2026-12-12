'use client'

import { useDemoAuth } from '@/components/auth/DemoAuthProvider'

export interface SiteNavLink {
  href: string
  label: string
  emphasis?: 'cta'
  external?: boolean
}

export function isSiteNavActive(pathname: string, href: string): boolean {
  return pathname === href || (href !== '/' && pathname.startsWith(href + '/'))
}

export function useSiteNavLinks(): { logoHref: string; links: SiteNavLink[] } {
  const { user } = useDemoAuth()
  return {
    logoHref: '/',
    links: [
      user ? { href: '/dashboard', label: 'Dashboard' } : { href: '/', label: 'Home' },
      { href: '/explore', label: 'Explore' },
      user
        ? { href: '/study-library', label: 'Study Library' }
        : { href: '/studies', label: 'Studies' },
      ...(user ? [{ href: '/paths', label: 'Paths' }] : []),
      { href: '/arena', label: 'Arena' },
      { href: '/about', label: 'About' },
    ],
  }
}
