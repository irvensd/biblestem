'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CompletionScreen } from '@/components/lessons/CompletionScreen'
import { LessonHeader } from '@/components/lessons/LessonHeader'
import { LessonMobileMap } from '@/components/lessons/LessonMobileMap'
import { LessonNavigation } from '@/components/lessons/LessonNavigation'
import { LessonQuizStep } from '@/components/lessons/LessonQuizStep'
import { LessonLayout } from '@/components/lessons/LessonLayout'
import { LessonSidebar } from '@/components/lessons/LessonSidebar'
import { LessonStepRenderer } from '@/components/lessons/LessonStepRenderer'
import { isFoundationLessonShellSections } from '@/lib/foundation-lesson-shell'
import {
  buildLessonSteps,
  buildLessonStepsFromSections,
  findCrossReferenceStepIndex,
  findNotesStepIndex,
} from '@/lib/lesson-steps'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import { useLocalDashboardProgress } from '@/hooks/useLocalDashboardProgress'
import { persistMarkLessonComplete, persistSaveLessonProgress } from '@/lib/dashboard-progress-sync'
import { persistStudySessionSeconds } from '@/lib/dashboard-progress-sync'
import { countWordInsightsInContent } from '@/lib/lesson-insight-count'
import { lessonNoteStorageKey, countLocalLessonNotes } from '@/lib/lesson-notes'
import { isDeeperStudyWorkflow, lessonProgressLabel } from '@/lib/deeper-lesson-workflow'
import { getNextLessonInSeries } from '@/lib/product-queries'
import { computeSeriesProgressPercent } from '@/lib/studies/progress'
import { extractScriptureChainsFromLessonContent } from '@/lib/lesson-scripture-chains'
import { extractPrimaryScriptureThreadForCompletion } from '@/lib/lesson-scripture-threads'
import { findMisunderstoodPassage } from '@/lib/misunderstood-passages'
import { extractWordInsightsForCompletion } from '@/lib/word-insights-completion'
import { REPORT_ISSUE_LINK_CLASSNAME, supportReportHref } from '@/lib/support/report-issue-href'
import type { StudyOverviewLessonRow } from '@/lib/studies/types'
import type { LessonReaderContent as LessonContent } from '@/lib/lesson-content'
import type { Lesson, StudySeries } from '@/lib/types/product'

export interface LessonReaderProps {
  study: StudySeries
  lesson: Lesson
  content: LessonContent
  /** From URL `?step=` (0-based). Clamped to available steps in the effect below. */
  initialStepIndex?: number
}

/** Single global guided lesson reader: layout, steps, sidebar, completion, and progress. */
export function LessonReader({ study, lesson, content, initialStepIndex = 0 }: LessonReaderProps) {
  const { user } = useDemoAuth()
  const userId = user?.id
  const router = useRouter()
  const pathname = usePathname()

  const steps = useMemo(() => {
    const hasAuthoredSections =
      lesson.sections.length > 0 && !isFoundationLessonShellSections(lesson.sections)
    if (hasAuthoredSections) {
      return buildLessonStepsFromSections(lesson.sections, lesson.scripture)
    }
    return buildLessonSteps(content)
  }, [lesson.sections, lesson.scripture, content])
  const total = steps.length
  const notesStepIndex = useMemo(() => findNotesStepIndex(steps), [steps])
  const crossReferenceStepIndex = useMemo(() => findCrossReferenceStepIndex(steps), [steps])
  const deeperWorkflow = useMemo(() => isDeeperStudyWorkflow(content), [content])
  const startIndex = useMemo(
    () => (total > 0 ? Math.min(Math.max(0, initialStepIndex), total - 1) : 0),
    [total, initialStepIndex],
  )
  const [index, setIndex] = useState(startIndex)
  const [complete, setComplete] = useState(false)
  const [notesTick, setNotesTick] = useState(0)
  const localProgress = useLocalDashboardProgress()
  const [quizRequiredPassed, setQuizRequiredPassed] = useState(false)

  const setLessonStepIndex = useCallback((next: number | ((prev: number) => number)) => {
    setQuizRequiredPassed(false)
    setIndex(next)
  }, [])

  const nextLesson = useMemo(() => getNextLessonInSeries(study, lesson.slug), [study, lesson.slug])
  useEffect(() => {
    if (typeof window === 'undefined' || !pathname) return
    const params = new URLSearchParams(window.location.search)
    if (params.get('step') === String(index)) return
    params.set('step', String(index))
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }, [index, pathname, router])

  const progress = complete ? 1 : (index + 1) / total

  const lessonRows: StudyOverviewLessonRow[] = useMemo(
    () =>
      [...study.lessons]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((l, i) => ({
          id: l.id,
          slug: l.slug,
          lessonNumber: i + 1,
          title: l.title,
          shortDescription: l.summary,
          estimatedMinutes: l.durationMinutes,
        })),
    [study.lessons],
  )

  const seriesProgressPercent = useMemo(
    () => computeSeriesProgressPercent(study.slug, lessonRows, localProgress),
    [study.slug, lessonRows, localProgress],
  )

  useEffect(() => {
    const onNote = () => setNotesTick((t) => t + 1)
    window.addEventListener('biblestem-lesson-note', onNote)
    window.addEventListener('storage', onNote)
    return () => {
      window.removeEventListener('biblestem-lesson-note', onNote)
      window.removeEventListener('storage', onNote)
    }
  }, [])

  const wordInsightCount = useMemo(() => countWordInsightsInContent(content), [content])

  const notesCount = useMemo(() => {
    if (typeof window === 'undefined') return 0
    void notesTick
    return countLocalLessonNotes(study.slug, lesson.slug, total)
  }, [study.slug, lesson.slug, total, notesTick])

  const handleContinue = useCallback(() => {
    if (complete) return
    if (index < total - 1) {
      setLessonStepIndex((i) => i + 1)
    } else {
      setComplete(true)
    }
  }, [complete, index, total, setLessonStepIndex])

  const handlePreviousStep = useCallback(() => {
    if (complete) return
    setLessonStepIndex((i) => Math.max(0, i - 1))
  }, [complete, setLessonStepIndex])

  const reflectionLegacyKey = `biblestem-reflection-${study.slug}-${lesson.slug}`
  const stepNoteKey = lessonNoteStorageKey(study.slug, lesson.slug, index)

  const isReflectStep =
    steps[index]?.type === 'reflect_journal' ||
    (steps[index]?.type === 'db_section' && steps[index]?.sectionType === 'reflection')

  const backHref = `/study-library/${study.slug}`
  const reviewHref = `/study-library/${study.slug}/lesson/${lesson.slug}`

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }, [index, complete])

  useEffect(() => {
    if (complete || total <= 0) return
    void persistSaveLessonProgress(study.slug, lesson.slug, index, total, userId)
  }, [complete, index, total, study.slug, lesson.slug, userId])

  useEffect(() => {
    if (complete) return undefined

    let visibleSince = Date.now()
    let accumulatedVisibleMs = 0

    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        accumulatedVisibleMs += Date.now() - visibleSince
      } else {
        visibleSince = Date.now()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (document.visibilityState === 'visible') {
        accumulatedVisibleMs += Date.now() - visibleSince
      }
      const elapsed = Math.min(Math.floor(accumulatedVisibleMs / 1000), 90 * 60)
      persistStudySessionSeconds(elapsed, userId)
    }
  }, [study.slug, lesson.slug, index, complete, userId])

  useEffect(() => {
    if (!complete) return
    void persistMarkLessonComplete(study.slug, lesson.slug, total, userId)
  }, [complete, study.slug, lesson.slug, total, userId])

  const scriptureThreadForLesson = useMemo(
    () => extractPrimaryScriptureThreadForCompletion(content, lesson.sections),
    [content, lesson.sections],
  )

  const scriptureChainsForLesson = useMemo(() => {
    if (scriptureThreadForLesson) return []
    return extractScriptureChainsFromLessonContent(content, lesson.sections).slice(0, 3)
  }, [content, lesson.sections, scriptureThreadForLesson])

  const misunderstoodPassage = useMemo(
    () => findMisunderstoodPassage(study.slug, lesson.slug),
    [study.slug, lesson.slug],
  )

  const wordInsightLines = useMemo(() => extractWordInsightsForCompletion(content), [content])

  const stepThroughPct = total > 0 ? Math.round(((index + 1) / total) * 100) : 0
  const currentStep = steps[index]
  const isQuizStep = currentStep?.type === 'quiz_review'
  const continueQuizBlocked =
    isQuizStep &&
    currentStep.type === 'quiz_review' &&
    currentStep.quiz.settings.quizRequired &&
    !quizRequiredPassed

  const sideRail =
    !complete && total > 0 ? (
      <LessonSidebar
        lessonTitle={lesson.title}
        steps={steps}
        currentIndex={index}
        wordInsightCount={wordInsightCount}
        notesCount={notesCount}
        estimatedMinutes={lesson.durationMinutes}
        studyTitle={study.title}
        deeperWorkflow={deeperWorkflow}
        keyTension={content.keyTension}
        onGoToNextStep={index < total - 1 ? () => setLessonStepIndex((i) => i + 1) : undefined}
        onSelectStep={(i) => setLessonStepIndex(i)}
        notesStepIndex={notesStepIndex}
        crossReferenceStepIndex={crossReferenceStepIndex}
      />
    ) : null

  const mobileMap =
    !complete && total > 1 ? (
      <LessonMobileMap
        steps={steps}
        currentIndex={index}
        deeperWorkflow={deeperWorkflow}
        onSelectStep={(i) => setLessonStepIndex(i)}
        notesStepIndex={notesStepIndex}
        crossReferenceStepIndex={crossReferenceStepIndex}
      />
    ) : null

  return (
    <LessonLayout
      heading={
        <LessonHeader
          backHref={backHref}
          seriesSlug={study.slug}
          seriesTitle={study.title}
          lessonTitle={lesson.title}
          stepLabel={
            complete
              ? ''
              : lessonProgressLabel(index, total, deeperWorkflow, { pct: stepThroughPct })
          }
          showCompleteLabel={complete}
        />
      }
      progress={progress}
      stepIndex={complete ? undefined : index}
      totalSteps={complete ? undefined : total}
      deeperWorkflow={deeperWorkflow}
      sideRail={sideRail}
      mobileLessonMap={mobileMap}
    >
      <article className="study-text">
        {complete ? (
          <CompletionScreen
            seriesSlug={study.slug}
            lessonSlug={lesson.slug}
            lessonStepCount={total}
            seriesTitle={study.title}
            lessonTitle={lesson.title}
            nextLesson={nextLesson}
            completionSummary={content.completionSummary}
            forwardQuestion={content.forwardQuestion}
            seriesCompleteScreen={content.seriesCompleteScreen}
            studyProgressPercent={seriesProgressPercent}
            reviewLessonHref={reviewHref}
            backToSeriesHref={backHref}
            scriptureThread={scriptureThreadForLesson ?? undefined}
            scriptureChains={
              scriptureChainsForLesson.length > 0 ? scriptureChainsForLesson : undefined
            }
            wordInsightLines={wordInsightLines.length > 0 ? wordInsightLines : undefined}
            misunderstoodPassage={misunderstoodPassage}
          />
        ) : isQuizStep && currentStep?.type === 'quiz_review' ? (
          <LessonQuizStep
            key={`quiz-${lesson.slug}-${index}`}
            step={currentStep}
            studySlug={study.slug}
            lessonSlug={lesson.slug}
            userId={userId}
            onPassingChange={setQuizRequiredPassed}
          />
        ) : (
          <div key={index} className="transition-opacity duration-200 ease-out">
            <LessonStepRenderer
              step={steps[index]!}
              reflectionStorageKey={stepNoteKey}
              noteContext={{
                studySlug: study.slug,
                lessonSlug: lesson.slug,
                stepIndex: index,
                userId,
              }}
              legacyReflectionKey={isReflectStep ? reflectionLegacyKey : undefined}
            />
          </div>
        )}
      </article>

      {deeperWorkflow && sideRail && !complete ? (
        <div className="mt-10 border-t border-zinc-200/70 pt-8 lg:hidden">{sideRail}</div>
      ) : null}

      {!complete ? (
        <div className="border-t border-zinc-200/70 bg-stone-50/50 px-4 py-3 text-center">
          <Link
            href={supportReportHref({
              type: 'content-correction',
              study: study.slug,
              lesson: lesson.slug,
              step: String(index + 1),
            })}
            className={`${REPORT_ISSUE_LINK_CLASSNAME} text-xs`}
          >
            Report an issue with this lesson
          </Link>
        </div>
      ) : null}

      {complete ? null : (
        <LessonNavigation
          continueLabel={index === total - 1 ? 'Finish lesson' : 'Continue'}
          onContinue={handleContinue}
          showPrevious={index > 0}
          onPrevious={handlePreviousStep}
          continueDisabled={continueQuizBlocked}
        />
      )}
    </LessonLayout>
  )
}
