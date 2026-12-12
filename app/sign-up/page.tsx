import { AccountPage } from '@/components/auth/AccountPage'
import type { Metadata } from 'next'
import { GetStartedPageClient } from '@/components/get-started/GetStartedPageClient'

export const metadata: Metadata = {
  title: 'Create your account · BibleStem',
  description: 'Create a free BibleStem account. You must be at least 13 years old.',
  alternates: { canonical: '/sign-up' },
  openGraph: { url: '/sign-up', images: [{ url: '/logo.png', alt: 'BibleStem' }] },
}

export default function SignUpPage() {
  return (
    <AccountPage
      scene="city"
      eyebrow="Free account"
      title="Create your account"
      description="Save your notes and study progress across devices."
    >
      <GetStartedPageClient />
    </AccountPage>
  )
}
