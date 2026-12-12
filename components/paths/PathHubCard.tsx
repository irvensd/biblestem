import Image from 'next/image'
import { artUrl } from '@/lib/explore/collections'
import { trackArt } from '@/components/studies/StudiesPreviewTrackCard'
import { Icon } from '@/components/explore/Icon'
import Link from 'next/link'
import { formatTrackStudyMeta, type StudyTrackHubCard } from '@/lib/study-tracks'

export function PathHubCard({ card }: { card: StudyTrackHubCard }) {
  const meta = formatTrackStudyMeta(card.studyCount, card.track.level)

  return (
    <Link href={card.routeHref} className="bs-card bs-track">
      <div className="bs-cover">
        <Image src={artUrl(trackArt[card.track.level])} alt="" fill unoptimized />
      </div>
      <div className="bs-card-copy">
        <div className="bs-eyebrow">{meta}</div>
        <h2>{card.track.publicLabel}</h2>
        <p>{card.track.hubDescription}</p>
        {card.recommendedStart && <div className="study-state">Recommended start</div>}
        <span className="bs-link">
          {card.ctaLabel} <Icon name="arrow" size={18} />
        </span>
      </div>
    </Link>
  )
}
