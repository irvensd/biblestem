import { AccountPage } from '@/components/auth/AccountPage'
import type { Metadata } from 'next'
import { ForgotPasswordForm } from '@/app/forgot-password/ForgotPasswordForm'

export const metadata: Metadata = {
  title: 'Reset password · BibleStem',
  description: 'Send a BibleStem password reset link to your email.',
  robots: { index: false, follow: false },
}

export default function ForgotPasswordPage() {
  return (
    <AccountPage
      eyebrow="Account recovery"
      title="Reset your password"
      description="Enter the email address you use for BibleStem."
    >
      <ForgotPasswordForm />
    </AccountPage>
  )
}
