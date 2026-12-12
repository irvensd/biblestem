import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@/components/explore/Icon'
import { artUrl } from '@/lib/explore/collections'
import { formatPreviewTrackMeta, type StudyTrackDefinition } from '@/lib/study-tracks'

export const trackArt = {
  Beginner: 'connections',
  Intermediate: 'timeline',
  Advanced: 'manuscripts',
}

interface StudiesPreviewTrackCardProps {
  track: StudyTrackDefinition
  studyCount: number
}

export function StudiesPreviewTrackCard({ track, studyCount }: StudiesPreviewTrackCardProps) {
  return (
    <Link href={track.previewHref} className="bs-card bs-track">
      <div className="bs-cover">
        <Image src={artUrl(trackArt[track.level])} alt="" fill unoptimized />
      </div>
      <div className="bs-card-copy">
        <div className="bs-eyebrow">
          {formatPreviewTrackMeta(studyCount, track.previewMetaLabel)}
        </div>
        <h2>{track.publicLabel}</h2>
        <p>{track.sectionDescription}</p>
        <span className="bs-link">
          {track.previewCta} <Icon name="arrow" size={18} />
        </span>
      </div>
    </Link>
  )
}
