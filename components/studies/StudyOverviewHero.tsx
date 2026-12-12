import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icon } from '@/components/explore/Icon'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { studyCover } from '@/lib/studies/artwork'
import { getPublicTrackLabelForLevel } from '@/lib/study-tracks'
import type { StudyLevel } from '@/lib/types/product'
import { studyPathPageHref } from '@/lib/path-routes'

interface StudyOverviewHeroProps {
  slug: string
  studyTitle: string
  subtitle: string
  level: StudyLevel
  pathLabel: string
  pathSlug: string
  durationSummary: string
  lessonCount: number
  primaryCtaHref: string
  primaryCtaLabel: string
  /** Auth-aware line under CTAs (sign-in prompt vs signed-in reassurance). */
  progressAccountHint: ReactNode | null
}

export function StudyOverviewHero({
  slug,
  studyTitle,
  subtitle,
  level,
  pathLabel,
  pathSlug,
  durationSummary,
  lessonCount,
  primaryCtaHref,
  primaryCtaLabel,
  progressAccountHint,
}: StudyOverviewHeroProps) {
  const trackLabel = getPublicTrackLabelForLevel(level)

  return (
    <AcademyBanner art={studyCover(slug)}>
      <div className="bs-eyebrow">
        <span />
        {trackLabel}
      </div>
      <h1>{studyTitle}</h1>
      <p className="bs-lead">{subtitle}</p>
      <div className="study-meta">
        <span>
          <Icon name="book" size={17} />
          {lessonCount} {lessonCount === 1 ? 'lesson' : 'lessons'}
        </span>
        <span>
          <Icon name="timeline" size={17} />
          {durationSummary}
        </span>
        <Link className="bs-link" href={studyPathPageHref(pathSlug)}>
          {pathLabel}
          <Icon name="arrow" size={16} />
        </Link>
      </div>
      <div className="bs-actions">
        <Link className="bs-button" href={primaryCtaHref}>
          {primaryCtaLabel}
          <Icon name="arrow" size={18} />
        </Link>
        <Link className="bs-button bs-outline" href="#lessons">
          View lessons
        </Link>
      </div>
      {progressAccountHint ? <div className="study-account">{progressAccountHint}</div> : null}
    </AcademyBanner>
  )
}
