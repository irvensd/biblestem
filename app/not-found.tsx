import type { Metadata } from 'next'
import { ContactEmailLink } from '@/components/site/ContactEmailLink'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Page not found · BibleStem',
}

export default function NotFound() {
  return (
    <div className="academy bs-message">
      <AcademyBanner art="maps">
        <div className="bs-eyebrow">
          <span />
          Error 404
        </div>
        <h1>Page not found</h1>
        <p className="bs-lead">
          This page may have moved or does not exist. Need help? Email{' '}
          <ContactEmailLink
            showAddress
            subject="BibleStem inquiry"
            className="font-medium text-pine-800 underline decoration-pine-800/30 underline-offset-[3px] hover:text-pine-900"
          />
          .
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="/study-library" variant="primary">
            Back to Study Library
          </Button>
          <Button href="/" variant="secondary">
            Go home
          </Button>
        </div>
      </AcademyBanner>
    </div>
  )
}
