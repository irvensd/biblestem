import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageIntro } from '@/components/site/PageIntro'
import { SupportRequestForm } from '@/components/support/SupportRequestForm'

export const metadata: Metadata = {
  title: 'Report an issue · BibleStem',
  description: 'Report a bug, typo, or broken lesson. You do not need an account.',
  robots: { index: false, follow: false },
}

function SupportFormFallback() {
  return <div className="h-40 animate-pulse rounded-xl bg-pine-100" />
}

export default function SupportPage() {
  return (
    <div className="academy bs-info">
      <PageIntro
        art="maps"
        eyebrow="Support"
        title="Report an issue"
        description="Tell us about a bug, typo, broken link, or lesson problem. You do not need an account. Include your email so we can follow up."
      />
      <div className="overflow-x-hidden pt-8 pb-14 md:pt-10">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl">
            <Suspense fallback={<SupportFormFallback />}>
              <SupportRequestForm variant="standalone" />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
