'use client'

import { useEffect, useMemo } from 'react'
import Link from 'next/link'
import { CatalogSourceNotice } from '@/components/site/CatalogSourceNotice'
import { Button } from '@/components/ui/Button'
import { StudySummaryCard } from '@/components/studies/StudySummaryCard'
import { StudyOverviewHero } from '@/components/studies/StudyOverviewHero'
import { WhatYouWillLearn } from '@/components/studies/WhatYouWillLearn'
import { LessonList } from '@/components/studies/LessonList'
import { RelatedStudies } from '@/components/studies/RelatedStudies'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import { hydrateLocalProgressFromSupabase } from '@/lib/dashboard-progress-sync'
import { useLocalDashboardProgress } from '@/hooks/useLocalDashboardProgress'
import { lessonKey } from '@/lib/dashboard-local-progress'
import type { LocalDashboardProgress } from '@/lib/dashboard-local-progress'
import {
  allLessonsCompleted,
  computeSeriesProgressPercent,
  getPrimaryAction,
  primaryCtaHref,
  primaryCtaLabel,
} from '@/lib/studies/progress'
import type { CatalogSource } from '@/lib/catalog/catalog-shared'
import type { LessonScriptureThreadRecap } from '@/lib/scripture-thread-types'
import type { StudyOverviewStatic } from '@/lib/studies/types'
import type { StudyPath, StudySeries, StudySeriesWithPath } from '@/lib/types/product'
import { ScriptureThread } from '@/components/lessons/ScriptureThread'
import { REPORT_ISSUE_LINK_CLASSNAME, supportReportHref } from '@/lib/support/report-issue-href'

interface StudyOverviewShellProps {
  overview: StudyOverviewStatic
  /** Catalog series metadata. Lesson bodies are not included. */
  studySeries?: StudySeriesWithPath
  scriptureThreads?: LessonScriptureThreadRecap[]
  relatedStudies: StudySeries[]
  studyPaths: StudyPath[]
  showCatalogFallback: boolean
  catalogSource: CatalogSource
}

function currentLessonTitleFromProgress(
  overview: StudyOverviewStatic,
  p: LocalDashboardProgress,
): string | null {
  if (allLessonsCompleted(overview.seriesSlug, overview.lessons, p)) return null
  const last = p.lastLesson
  if (last?.seriesSlug !== overview.seriesSlug) return null
  const match = overview.lessons.find((l) => l.slug === last.lessonSlug)
  if (!match) return null
  if (p.completedKeys.includes(lessonKey(overview.seriesSlug, match.slug))) return null
  return match.title
}

export function StudyOverviewShell({
  overview,
  studySeries,
  scriptureThreads = [],
  relatedStudies,
  studyPaths,
  showCatalogFallback,
  catalogSource,
}: StudyOverviewShellProps) {
  const { user, isReady } = useDemoAuth()
  const progress = useLocalDashboardProgress()

  useEffect(() => {
    if (!user?.id) return
    void hydrateLocalProgressFromSupabase(user.id)
  }, [user?.id])

  const progressPercent = useMemo(
    () => computeSeriesProgressPercent(overview.seriesSlug, overview.lessons, progress),
    [overview.lessons, overview.seriesSlug, progress],
  )

  const seriesComplete = useMemo(
    () => allLessonsCompleted(overview.seriesSlug, overview.lessons, progress),
    [overview.lessons, overview.seriesSlug, progress],
  )

  const studyScriptureThreads = scriptureThreads

  const primaryAction = useMemo(
    () => getPrimaryAction(overview.seriesSlug, overview.lessons, progress),
    [overview.lessons, overview.seriesSlug, progress],
  )

  const heroHref = useMemo(
    () => primaryCtaHref(primaryAction, overview.seriesSlug, overview.lessons, progress),
    [overview.lessons, overview.seriesSlug, primaryAction, progress],
  )

  const heroLabel = primaryCtaLabel(primaryAction)

  const currentLessonTitle = useMemo(
    () => currentLessonTitleFromProgress(overview, progress),
    [overview, progress],
  )

  const progressAccountHint = useMemo(() => {
    if (!isReady) return null
    if (user?.id) {
      return (
        <p className="text-sm text-zinc-500">
          Your progress saves to your account.
        </p>
      )
    }
    if (user) {
      return (
        <p className="text-sm text-zinc-500">
          You&apos;re signed in. Progress is still stored on this device for now.
        </p>
      )
    }
    return (
      <p className="text-sm text-zinc-500">
        <Link
          href="/sign-in"
          className="font-medium text-pine-800 underline-offset-2 hover:text-pine-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-800"
        >
          Sign in
        </Link>{' '}
        to save progress across devices when available.
      </p>
    )
  }, [isReady, user])

  return (
    <div className="academy bs-studies study-overview">
      {showCatalogFallback ? (
        <div className="border-b border-amber-200/50 bg-amber-50/40">
          <div className="container-shell py-2.5">
            <div className="max-w-xl">
              <CatalogSourceNotice source={catalogSource} />
            </div>
          </div>
        </div>
      ) : null}

      <nav aria-label="Breadcrumb" className="border-b border-zinc-200/80 bg-stone-50">
        <div className="bs-wrap py-3 text-sm text-zinc-600">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link
                href="/study-library"
                className="font-medium text-pine-800 hover:text-pine-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-800"
              >
                Study Library
              </Link>
            </li>
            <li className="text-zinc-400" aria-hidden>
              /
            </li>
            <li className="text-zinc-900">{overview.title}</li>
          </ol>
        </div>
      </nav>

      {seriesComplete ? (
        <div className="border-b border-zinc-200/80 bg-white">
          <div className="container-shell max-w-5xl py-8">
            <div className="space-y-6">
              <div className="rounded-xl border border-zinc-200/90 bg-stone-50/80 p-6 ring-1 ring-zinc-950/[0.03] md:p-8">
                <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
                  Study complete
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  You have completed {overview.title}.
                </p>
                <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href={`#lessons`} className="w-full sm:w-auto">
                    Review lessons
                  </Button>
                  <Button href="/study-library" variant="secondary" className="w-full sm:w-auto">
                    Explore related studies
                  </Button>
                </div>
              </div>

              {studySeries && studyScriptureThreads.length > 0 ? (
                <div className="min-w-0 rounded-xl border border-zinc-200/90 bg-stone-50/80 p-4 ring-1 ring-zinc-950/[0.03] sm:p-6 md:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                    SCRIPTURE THREAD
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
                    Connections you studied
                  </h3>
                  {studyScriptureThreads.length > 5 ? (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      You studied {studyScriptureThreads.length} Scripture threads in this study.
                    </p>
                  ) : null}
                  <div className="mt-5 flex min-w-0 flex-col gap-4">
                    {studyScriptureThreads.slice(0, 5).map((thread) => (
                      <ScriptureThread
                        key={thread.id}
                        title={thread.title}
                        question={thread.question}
                        references={thread.references}
                        takeaway={thread.takeaway}
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <StudyOverviewHero
        slug={overview.seriesSlug}
        studyTitle={overview.title}
        subtitle={overview.subtitle}
        level={overview.level}
        pathLabel={overview.pathLabel}
        pathSlug={overview.pathSlug}
        durationSummary={overview.durationSummary}
        lessonCount={overview.lessonCount}
        primaryCtaHref={heroHref}
        primaryCtaLabel={heroLabel}
        progressAccountHint={progressAccountHint}
      />
      <div className="bs-wrap bs-section">
        <div className="study-overview-grid">
          <div className="space-y-9">
            <section id="lessons" className="scroll-mt-28">
              <h2>Lessons in this study</h2>
              <div className="mt-5">
                <LessonList
                  studySlug={overview.seriesSlug}
                  lessons={overview.lessons}
                  progress={progress}
                />
              </div>
            </section>
            <section className="bs-pane">
              <h2>About this study</h2>
              <p>{overview.longDescription}</p>
              <WhatYouWillLearn items={overview.whatYouWillLearn} />
            </section>
            <Link
              href={supportReportHref({ type: 'content-correction', study: overview.seriesSlug })}
              className={REPORT_ISSUE_LINK_CLASSNAME}
            >
              Report an issue with this study
            </Link>
          </div>
          <StudySummaryCard
            lessonCount={overview.lessonCount}
            estimatedMinutes={overview.estimatedMinutes}
            level={overview.level}
            pathLabel={overview.pathLabel}
            progressPercent={progressPercent}
            currentLessonTitle={currentLessonTitle}
            seriesComplete={seriesComplete}
          />
        </div>
        <div className="mt-12">
          <RelatedStudies studies={relatedStudies} paths={studyPaths} />
        </div>
      </div>
    </div>
  )
}
