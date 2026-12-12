'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useLayoutEffect, useMemo } from 'react'
import { AccountLoading } from '@/components/auth/AccountLoading'
import { SignInForm } from '@/app/sign-in/SignInForm'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import { readAuthRedirectParam } from '@/lib/auth/auth-redirect'

export default function SignInPageClient() {
  const { user, isReady } = useDemoAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const afterSignInHref = useMemo(
    () => readAuthRedirectParam(searchParams) ?? '/dashboard',
    [searchParams],
  )

  useLayoutEffect(() => {
    if (isReady && user) {
      router.replace(afterSignInHref)
    }
  }, [isReady, user, router, afterSignInHref])

  useEffect(() => {
    if (isReady && !user) {
      router.prefetch('/dashboard')
    }
  }, [isReady, user, router])

  if (!isReady) return <AccountLoading />
  return user ? null : <SignInForm />
}
