'use client'

import { type FormEvent, useState } from 'react'
import { AUTH_REQUIRES_SUPABASE_MESSAGE } from '@/components/auth/DemoAuthProvider'
import {
  AccountField,
  AccountNotice,
  AccountSubmit,
  AccountSwitch,
} from '@/components/auth/AccountFields'
import { passwordResetRedirectUrl } from '@/lib/site-url'
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client'

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const [pending, setPending] = useState(false)
  const supabaseConfigured = isSupabaseConfigured()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const supabase = getSupabaseBrowserClient()
    if (!supabase) {
      setError(AUTH_REQUIRES_SUPABASE_MESSAGE)
      return
    }
    setPending(true)
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: passwordResetRedirectUrl(),
        },
      )
      if (resetError) {
        setError(resetError.message)
        return
      }
      setSent(true)
    } finally {
      setPending(false)
    }
  }

  const disabled = pending || !supabaseConfigured
  return (
    <>
      {sent ? (
        <p className="bs-auth-notice" role="status">
          If an account exists for that email, a reset link is on its way. Open it on this device to
          choose a new password.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <AccountNotice configured={supabaseConfigured} error={error} />
          <AccountField field="email" value={email} onChange={setEmail} disabled={disabled} />
          <AccountSubmit disabled={disabled}>
            {pending ? 'Sending…' : 'Send reset link'}
          </AccountSubmit>
        </form>
      )}
      <AccountSwitch />
    </>
  )
}
