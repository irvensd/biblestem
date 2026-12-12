'use client'

import { useEffect } from 'react'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { Button } from '@/components/ui/Button'
import { supportReportHref } from '@/lib/support/report-issue-href'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error('[BibleStem error boundary]', error)
    }
  }, [error])

  return (
    <div className="academy bs-message">
      <AcademyBanner art="history">
        <div className="bs-eyebrow">
          <span />
          BibleStem
        </div>
        <h1>Something went wrong.</h1>
        <p className="bs-lead">Please refresh the page or report the issue if it continues.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="button" variant="primary" onClick={() => reset()}>
            Try again
          </Button>
          <Button href={supportReportHref({ type: 'bug' })} variant="secondary">
            Report issue
          </Button>
        </div>
      </AcademyBanner>
    </div>
  )
}
