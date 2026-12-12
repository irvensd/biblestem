'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { type FormEvent, useMemo, useState } from 'react'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import {
  AccountField,
  AccountNotice,
  AccountSubmit,
  AccountSwitch,
} from '@/components/auth/AccountFields'
import { readAuthRedirectParam, signUpRedirectUrl } from '@/lib/auth/auth-redirect'
import { isSupabaseConfigured } from '@/lib/supabase/client'

export function SignInForm() {
  const searchParams = useSearchParams()
  const { login } = useDemoAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const supabaseConfigured = isSupabaseConfigured()
  const signUpHref = useMemo(() => {
    const redirect = readAuthRedirectParam(searchParams)
    return redirect ? signUpRedirectUrl(redirect) : '/sign-up'
  }, [searchParams])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setPending(true)
    try {
      const result = await login(email, password)
      if (!result.ok) {
        setError(result.message)
        return
      }
    } finally {
      setPending(false)
    }
  }

  const disabled = pending || !supabaseConfigured
  return (
    <>
      <form onSubmit={handleSubmit}>
        <AccountNotice configured={supabaseConfigured} error={error} />
        <AccountField field="email" value={email} onChange={setEmail} disabled={disabled} />
        <AccountField
          field="current-password"
          value={password}
          onChange={setPassword}
          disabled={disabled}
        />
        <AccountSubmit disabled={disabled}>{pending ? 'Signing in…' : 'Sign in'}</AccountSubmit>
      </form>
      <AccountSwitch>
        New to BibleStem? <Link href={signUpHref}>Create an account</Link>
      </AccountSwitch>
    </>
  )
}
