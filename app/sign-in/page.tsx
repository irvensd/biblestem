import { AccountPage } from '@/components/auth/AccountPage'
import type { Metadata } from 'next'
import SignInPageClient from './SignInPageClient'

export const metadata: Metadata = {
  title: 'Sign in · BibleStem',
  description: 'Sign in to BibleStem to read lessons and save progress.',
  alternates: { canonical: '/sign-in' },
  openGraph: { url: '/sign-in', images: [{ url: '/logo.png', alt: 'BibleStem' }] },
}

export default function SignInPage() {
  return (
    <AccountPage
      eyebrow="Sign in"
      title="Welcome back"
      description="Pick up where you left off in your studies."
    >
      <SignInPageClient />
    </AccountPage>
  )
}
