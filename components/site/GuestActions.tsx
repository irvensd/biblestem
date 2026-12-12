'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Button } from '@/components/ui/Button'
import {
  readAuthRedirectParam,
  signInRedirectUrl,
  signUpRedirectUrl,
} from '@/lib/auth/auth-redirect'

interface ActionsProps {
  onNavigate?: () => void
}

function AccountAction({ onNavigate, joining }: ActionsProps & { joining: boolean }) {
  const destination = readAuthRedirectParam(useSearchParams())
  const href = joining
    ? destination
      ? signInRedirectUrl(destination)
      : '/sign-in'
    : destination
      ? signUpRedirectUrl(destination)
      : '/sign-up'

  return (
    <Button href={href} onClick={onNavigate} className="bs-button">
      {joining ? 'Sign in' : 'Create account'}
    </Button>
  )
}

export function GuestActions({ onNavigate }: ActionsProps) {
  const pathname = usePathname()
  const joining = pathname === '/sign-up' || pathname === '/get-started'
  if (joining || pathname === '/sign-in') {
    return (
      <Suspense fallback={null}>
        <AccountAction onNavigate={onNavigate} joining={joining} />
      </Suspense>
    )
  }

  return (
    <>
      <Button href="/sign-in" variant={onNavigate ? 'secondary' : 'ghost'} onClick={onNavigate}>
        Sign in
      </Button>
      <Button href="/get-started" className="bs-button" onClick={onNavigate}>
        Get started
      </Button>
    </>
  )
}
