import { AccountPage } from '@/components/auth/AccountPage'
import type { Metadata } from 'next'
import { ResetPasswordForm } from '@/app/auth/reset/ResetPasswordForm'

export const metadata: Metadata = {
  title: 'New password · BibleStem',
  description: 'Set a new BibleStem password.',
  robots: { index: false, follow: false },
}

export default function ResetPasswordPage() {
  return (
    <AccountPage
      eyebrow="Account recovery"
      title="New password"
      description="Choose a new password for your BibleStem account."
    >
      <ResetPasswordForm />
    </AccountPage>
  )
}
