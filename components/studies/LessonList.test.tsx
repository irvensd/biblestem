import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { JSDOM } from 'jsdom'
import {
  emptyLocalProgress,
  lessonKey,
  type LocalDashboardProgress,
} from '@/lib/dashboard-local-progress'
import { getPrimaryAction, primaryCtaHref } from '@/lib/studies/progress'
import { LessonList } from './LessonList'

const lessons = ['one', 'two'].map((slug, i) => ({
  slug,
  id: slug,
  title: slug,
  shortDescription: '',
  lessonNumber: i + 1,
  estimatedMinutes: 10,
}))
const progress: LocalDashboardProgress = {
  ...emptyLocalProgress(),
  completedKeys: [lessonKey('series', 'one')],
  lastLesson: {
    seriesSlug: 'series',
    lessonSlug: 'two',
    stepIndex: 3,
    totalSteps: 8,
    updatedAt: '2026-01-01T00:00:00Z',
  },
}
function links(p: LocalDashboardProgress) {
  const hero = primaryCtaHref(getPrimaryAction('series', lessons, p), 'series', lessons, p)
  const list = JSDOM.fragment(
    renderToStaticMarkup(<LessonList studySlug="series" lessons={lessons} progress={p} />),
  )
  return [hero, ...Array.from(list.querySelectorAll('a'), (a) => a.getAttribute('href'))]
}
const one = '/study-library/series/lesson/one'
const two = '/study-library/series/lesson/two'
describe('Study navigation', () => {
  it('continues the same step from the main button and the active lesson row', () => {
    assert.deepEqual(links(progress), [two + '?step=3', one, two + '?step=3'])
  })
  it('starts completed lessons from the beginning on review', () => {
    assert.deepEqual(
      links({
        ...progress,
        completedKeys: [...progress.completedKeys, lessonKey('series', 'two')],
      }),
      [one, one, two],
    )
  })
  it('does not reuse a step from another series', () => {
    assert.deepEqual(
      links({ ...progress, lastLesson: { ...progress.lastLesson!, seriesSlug: 'different' } }),
      [two, one, two],
    )
  })
})
