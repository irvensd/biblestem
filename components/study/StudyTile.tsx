import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@/components/explore/Icon'
import { artUrl } from '@/lib/explore/collections'
import { studyCover } from '@/lib/studies/artwork'
import { getPathNameForSeries } from '@/lib/product-queries'
import {
  effectiveStudySeriesMinutes,
  formatStudyTotalDurationLabel,
} from '@/lib/studies/derive-overview'
import { getStudyLibrarySummaryLine } from '@/lib/study-summary-line'
import type { StudyPath, StudySeries } from '@/lib/types/product'

type Props = {
  study: StudySeries
  paths?: StudyPath[]
  href: string
  action: string
  category?: string | null
  compact?: boolean
  progressLabel?: string
}

export function StudyTile({ study, paths, href, action, category, compact, progressLabel }: Props) {
  const path = getPathNameForSeries(study, paths)
  const duration = formatStudyTotalDurationLabel(effectiveStudySeriesMinutes(study))
  return (
    <Link href={href} className={'bs-card study-tile' + (compact ? ' study-compact' : '')}>
      <div className="bs-cover">
        <Image src={artUrl(studyCover(study.slug))} alt="" fill unoptimized />
      </div>
      <div className="study-tile-body">
        <div className="bs-eyebrow">{path}</div>
        <h3>{study.title}</h3>
        <p className={compact ? 'line-clamp-2' : 'line-clamp-3'}>
          {getStudyLibrarySummaryLine(study)}
        </p>
        {progressLabel && <div className="study-state">{progressLabel}</div>}
        <div className="study-meta">
          <span>
            <Icon name="book" size={15} />
            {study.lessonsCount} {study.lessonsCount === 1 ? 'lesson' : 'lessons'}
          </span>
          <span>
            <Icon name="timeline" size={15} />
            {duration}
          </span>
          {category && category !== path && <span>{category}</span>}
        </div>
        <span className="bs-link">
          {action}
          <Icon name="arrow" size={17} />
        </span>
      </div>
    </Link>
  )
}
