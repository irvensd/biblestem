'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { Icon } from '@/components/explore/Icon'
import { AUTH_REQUIRES_SUPABASE_MESSAGE } from '@/components/auth/DemoAuthProvider'

const fields = {
  name: { label: 'Full name', icon: 'person', type: 'text', placeholder: 'First and last name' },
  email: { label: 'Email address', icon: 'mail', type: 'email', placeholder: 'you@example.com' },
  'current-password': {
    label: 'Password',
    icon: 'lock',
    type: 'password',
    placeholder: 'Enter your password',
  },
  'new-password': {
    label: 'Password',
    icon: 'lock',
    type: 'password',
    placeholder: 'At least 6 characters',
  },
} as const

type AccountFieldProps = {
  field: keyof typeof fields
  value: string
  onChange: (value: string) => void
  disabled: boolean
}

export function AccountField({ field, value, onChange, disabled }: AccountFieldProps) {
  const [visible, setVisible] = useState(false)
  const { label, icon, type, placeholder } = fields[field]
  const password = type === 'password'
  const name = password ? 'password' : field

  return (
    <div className="bs-auth-field">
      <div className="bs-row">
        <label htmlFor={name}>{label}</label>
        {field === 'current-password' && <Link href="/forgot-password">Forgot password?</Link>}
      </div>
      <div className="bs-auth-input">
        <Icon name={icon} size={19} />
        <input
          id={name}
          name={name}
          type={password && visible ? 'text' : type}
          autoComplete={field}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          minLength={field === 'new-password' ? 6 : undefined}
          disabled={disabled}
        />
        {password && (
          <button
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            disabled={disabled}
            onClick={() => setVisible((v) => !v)}
          >
            <Icon name={visible ? 'eyeOff' : 'eye'} />
          </button>
        )}
      </div>
    </div>
  )
}

export function AccountNotice({
  configured,
  error,
}: {
  configured: boolean
  error: string | null
}) {
  if (!configured)
    return (
      <p className="bs-auth-notice" role="status">
        {AUTH_REQUIRES_SUPABASE_MESSAGE}
      </p>
    )
  if (error)
    return (
      <p className="bs-auth-notice" role="alert">
        {error}
      </p>
    )
  return null
}

export function AccountSubmit({ disabled, children }: { disabled: boolean; children: ReactNode }) {
  return (
    <button type="submit" className="bs-button" disabled={disabled}>
      {children}
      <Icon name="arrow" size={19} />
    </button>
  )
}

export function AccountSwitch({ children }: { children?: ReactNode }) {
  return (
    <p className="bs-auth-alternate">{children ?? <Link href="/sign-in">Back to sign in</Link>}</p>
  )
}
