'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { type FormEvent, useEffect, useState } from 'react'
import { AUTH_REQUIRES_SUPABASE_MESSAGE } from '@/components/auth/DemoAuthProvider'
import {
  AccountField,
  AccountNotice,
  AccountSubmit,
  AccountSwitch,
} from '@/components/auth/AccountFields'
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client'

export function ResetPasswordForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [pending, setPending] = useState(false)
  const supabaseConfigured = isSupabaseConfigured()

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    let cancelled = false

    const code = searchParams.get('code')
    if (code) {
      void supabase.auth.exchangeCodeForSession(code).then(({ error: exchangeError }) => {
        if (cancelled) return
        if (exchangeError) {
          setError(exchangeError.message)
          return
        }
        setReady(true)
      })
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') setReady(true)
    })

    return () => {
      cancelled = true
      subscription.unsubscribe()
    }
  }, [searchParams])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const supabase = getSupabaseBrowserClient()
    if (!supabase) {
      setError(AUTH_REQUIRES_SUPABASE_MESSAGE)
      return
    }
    if (password.length < 6) {
      setError('Use at least 6 characters.')
      return
    }
    setPending(true)
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password })
      if (updateError) {
        setError(updateError.message)
        return
      }
      router.replace('/dashboard')
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <AccountNotice configured={supabaseConfigured} error={error} />
      {supabaseConfigured &&
        (ready ? (
          <form onSubmit={handleSubmit}>
            <AccountField
              field="new-password"
              value={password}
              onChange={setPassword}
              disabled={pending}
            />
            <AccountSubmit disabled={pending}>
              {pending ? 'Saving…' : 'Save password'}
            </AccountSubmit>
          </form>
        ) : (
          <div className="bs-auth-recovery">
            {!error && (
              <p role="status">
                {searchParams.get('code')
                  ? 'Checking your reset link…'
                  : 'Open the reset link from your email to continue.'}
              </p>
            )}
            <Link href="/forgot-password">Request a new reset link</Link>
          </div>
        ))}
      <AccountSwitch />
    </>
  )
}
