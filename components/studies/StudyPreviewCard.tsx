'use client'

import { StudyTile } from '@/components/study/StudyTile'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import { signUpRedirectUrl } from '@/lib/auth/auth-redirect'
import type { StudyPath, StudySeries } from '@/lib/types/product'

interface StudyPreviewCardProps {
  study: StudySeries
  paths?: StudyPath[]
}

/** Public preview card — Start free routes to sign-up or the authenticated study overview. */
export function StudyPreviewCard({ study, paths }: StudyPreviewCardProps) {
  const { user, isReady } = useDemoAuth()
  const overviewHref = `/study-library/${study.slug}`
  const ctaHref = isReady && user ? overviewHref : signUpRedirectUrl(overviewHref)

  return (
    <StudyTile
      study={study}
      paths={paths}
      href={ctaHref}
      action={isReady && user ? 'Open study' : 'Start free'}
    />
  )
}
