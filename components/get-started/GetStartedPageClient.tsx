'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { type FormEvent, useLayoutEffect, useMemo, useState } from 'react'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import {
  AccountField,
  AccountNotice,
  AccountSubmit,
  AccountSwitch,
} from '@/components/auth/AccountFields'
import { readAuthRedirectParam, signInRedirectUrl } from '@/lib/auth/auth-redirect'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { AccountLoading } from '@/components/auth/AccountLoading'

export function GetStartedPageClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, isReady, register } = useDemoAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmationSent, setConfirmationSent] = useState(false)
  const [pending, setPending] = useState(false)

  const supabaseConfigured = isSupabaseConfigured()
  const afterSignUpHref = useMemo(
    () => readAuthRedirectParam(searchParams) ?? '/dashboard',
    [searchParams],
  )
  const signInHref = useMemo(() => {
    const redirect = readAuthRedirectParam(searchParams)
    return redirect ? signInRedirectUrl(redirect) : '/sign-in'
  }, [searchParams])

  useLayoutEffect(() => {
    if (isReady && user) {
      router.replace(afterSignUpHref)
    }
  }, [isReady, user, router, afterSignUpHref])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!acceptedTerms) {
      setError(
        'Confirm that you are at least 13 and that you agree to the Terms and Privacy Policy.',
      )
      return
    }
    setPending(true)
    try {
      const result = await register(email, password, fullName)
      if (!result.ok) {
        setError(result.message)
      } else if ('confirmationRequired' in result) {
        setConfirmationSent(true)
        setPassword('')
      }
    } finally {
      setPending(false)
    }
  }

  if (!isReady) return <AccountLoading />
  if (user) return null

  const disabled = pending || !supabaseConfigured
  return (
    <>
      {confirmationSent ? (
        <p className="bs-auth-notice" role="status">
          Check your email to confirm your account. Once confirmed, return here to sign in.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <AccountNotice configured={supabaseConfigured} error={error} />
          <AccountField field="name" value={fullName} onChange={setFullName} disabled={disabled} />
          <AccountField field="email" value={email} onChange={setEmail} disabled={disabled} />
          <AccountField
            field="new-password"
            value={password}
            onChange={setPassword}
            disabled={disabled}
          />
          <label className="bs-auth-terms">
            <input
              type="checkbox"
              name="age-and-terms"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              disabled={disabled}
              required
            />
            <span>
              I am at least 13 years old and agree to the{' '}
              <Link href="/terms" target="_blank" rel="noopener noreferrer">
                Terms
              </Link>{' '}
              and{' '}
              <Link href="/privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          <AccountSubmit disabled={disabled || !acceptedTerms}>
            {pending ? 'Creating account…' : 'Create account'}
          </AccountSubmit>
        </form>
      )}
      <AccountSwitch>
        Already have an account? <Link href={signInHref}>Sign in</Link>
      </AccountSwitch>
    </>
  )
}
