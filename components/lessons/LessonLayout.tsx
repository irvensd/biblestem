import type { ReactNode } from 'react'
import { ProgressBar } from '@/components/lessons/ProgressBar'
import { lessonProgressAriaLabel } from '@/lib/deeper-lesson-workflow'

interface LessonLayoutProps {
  /** 0–1 */
  progress: number
  /** Current step index (0-based); shows subtle dots when both set. */
  stepIndex?: number
  totalSteps?: number
  /** Deeper Studies use “Part” in progress aria labels. */
  deeperWorkflow?: boolean
  heading?: ReactNode
  children: ReactNode
  /** Sticky desktop rail (large screens only). */
  sideRail?: ReactNode
  /** Collapsible map below the bar on small screens. */
  mobileLessonMap?: ReactNode
}

export function LessonLayout({
  progress,
  stepIndex,
  totalSteps,
  deeperWorkflow = false,
  heading,
  children,
  sideRail,
  mobileLessonMap,
}: LessonLayoutProps) {
  const showDots =
    typeof stepIndex === 'number' &&
    typeof totalSteps === 'number' &&
    totalSteps > 0 &&
    totalSteps <= 24

  return (
    <div className="study-reader" data-renderer="global-lesson-reader">
      {heading}
      <div className="study-tracker">
        <ProgressBar value={progress} />
        {showDots ? (
          <div
            className="hidden justify-center gap-2 py-2 lg:flex"
            role="status"
            aria-label={
              typeof stepIndex === 'number' && typeof totalSteps === 'number'
                ? lessonProgressAriaLabel(stepIndex, totalSteps, deeperWorkflow)
                : undefined
            }
          >
            {Array.from({ length: totalSteps }, (_, i) => (
              <span
                key={i}
                className={`h-1 w-1 rounded-full transition-colors ${
                  i <= stepIndex ? 'bg-pine-800/75' : 'bg-zinc-300/80'
                }`}
              />
            ))}
          </div>
        ) : null}
        {mobileLessonMap ? <div className="lg:hidden">{mobileLessonMap}</div> : null}
      </div>

      <div className={'bs-wrap study-reading-grid' + (sideRail ? ' with-rail' : '')}>
        <div className="study-page">{children}</div>
        {sideRail && <aside className="study-rail">{sideRail}</aside>}
      </div>
    </div>
  )
}
