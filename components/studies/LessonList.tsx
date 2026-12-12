import { LessonListItem } from '@/components/studies/LessonListItem'
import type { LocalDashboardProgress } from '@/lib/dashboard-local-progress'
import { lessonOverviewStatus, lessonOverviewHref } from '@/lib/studies/progress'
import type { StudyOverviewLessonRow } from '@/lib/studies/types'

interface LessonListProps {
  studySlug: string
  lessons: StudyOverviewLessonRow[]
  progress: LocalDashboardProgress
}

export function LessonList({ studySlug, lessons, progress }: LessonListProps) {
  return (
    <div className="rounded-xl border border-zinc-200/90 bg-white ring-1 ring-zinc-950/[0.03]">
      <ol className="px-4 sm:px-6">
        {lessons.map((lesson) => (
          <LessonListItem
            key={lesson.slug}
            href={lessonOverviewHref(studySlug, lesson.slug, progress)}
            lesson={lesson}
            status={lessonOverviewStatus(studySlug, lesson.slug, progress)}
          />
        ))}
      </ol>
    </div>
  )
}
