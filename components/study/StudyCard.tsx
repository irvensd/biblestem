import { StudyTile } from './StudyTile'
import { getStudyCategoryLabel } from '@/lib/study-tracks'
import type { StudyPath, StudySeries } from '@/lib/types/product'

interface StudyCardProps {
  study: StudySeries
  /** When set (e.g. from Supabase catalog), path labels match the live library. */
  paths?: StudyPath[]
  variant?: 'default' | 'compact'
  stepNumber?: number
  stepTotal?: number
  progressionState?: 'completed' | 'current' | 'upcoming'
}

export function StudyCard({
  study,
  paths,
  variant = 'default',
  stepNumber,
  stepTotal,
  progressionState,
}: StudyCardProps) {
  const stateLabel =
    progressionState === 'completed'
      ? 'Completed'
      : progressionState === 'current'
        ? 'Current'
        : progressionState === 'upcoming'
          ? 'Upcoming'
          : null

  const step = stepNumber != null && stepTotal != null ? `Step ${stepNumber} of ${stepTotal}` : null
  return (
    <StudyTile
      study={study}
      paths={paths}
      action="View study"
      href={'/study-library/' + study.slug}
      category={getStudyCategoryLabel(study, paths)}
      compact={variant === 'compact'}
      progressLabel={[step, stateLabel].filter(Boolean).join(' · ')}
    />
  )
}
