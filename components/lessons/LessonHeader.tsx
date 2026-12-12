import Link from 'next/link'
import { Icon } from '@/components/explore/Icon'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { studyCover } from '@/lib/studies/artwork'

interface LessonHeaderProps {
  backHref: string
  seriesSlug: string
  seriesTitle: string
  lessonTitle: string
  stepLabel: string
  showCompleteLabel?: boolean
}

export function LessonHeader({
  backHref,
  seriesSlug,
  seriesTitle,
  lessonTitle,
  stepLabel,
  showCompleteLabel,
}: LessonHeaderProps) {
  return (
    <div className="academy study-banner">
      <AcademyBanner art={studyCover(seriesSlug)}>
        <Link
          href={backHref}
          className="bs-link bs-back"
          aria-label={'Back to series · ' + seriesTitle}
        >
          <Icon name="left" size={16} />
          {seriesTitle}
        </Link>
        <h1>{lessonTitle}</h1>
        {!showCompleteLabel && <p className="study-step-count">{stepLabel}</p>}
      </AcademyBanner>
    </div>
  )
}
