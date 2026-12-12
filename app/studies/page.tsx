import type { Metadata } from 'next'
import Link from 'next/link'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { StudiesPreviewLibraryLink } from '@/components/studies/StudiesPreviewLibraryLink'
import { StudiesPreviewTrackCard } from '@/components/studies/StudiesPreviewTrackCard'
import { loadCatalog } from '@/lib/catalog/load-catalog'
import {
  getAdvancedBrowseStudies,
  getFoundationBrowseStudies,
  getIntermediateBrowseStudies,
} from '@/lib/study-library-levels'
import { STUDY_TRACKS } from '@/lib/study-tracks'

export const metadata: Metadata = {
  title: 'BibleStem Studies · Preview',
  description:
    'Explore the study tracks available on BibleStem. A free account is required to read lessons. There is no paid tier.',
  alternates: { canonical: '/studies' },
  openGraph: { url: '/studies', images: [{ url: '/logo.png', alt: 'BibleStem' }] },
}

export default async function StudiesPreviewPage() {
  const catalog = await loadCatalog()
  const trackCounts = {
    foundations: getFoundationBrowseStudies(catalog).length,
    hardQuestions: getIntermediateBrowseStudies(catalog.allSeries).length,
    advanced: getAdvancedBrowseStudies(catalog.allSeries).length,
  }

  return (
    <div className="academy bs-studies">
      <AcademyBanner art="history">
        <div className="bs-eyebrow">
          <span />
          Learning paths
        </div>
        <h1>Bible studies</h1>
        <p className="bs-lead">
          Preview a study track. A free account lets you read lessons, take quizzes and return to
          your last step.
        </p>
        <StudiesPreviewLibraryLink />
      </AcademyBanner>

      <div className="bs-wrap bs-section">
        <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          <StudiesPreviewTrackCard track={STUDY_TRACKS[0]} studyCount={trackCounts.foundations} />
          <StudiesPreviewTrackCard track={STUDY_TRACKS[1]} studyCount={trackCounts.hardQuestions} />
          <StudiesPreviewTrackCard track={STUDY_TRACKS[2]} studyCount={trackCounts.advanced} />
        </div>

        <div className="mt-12 rounded-xl border border-zinc-200/90 bg-stone-50 p-6 text-center shadow-sm ring-1 ring-zinc-950/[0.03] sm:p-8">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">Ready to begin?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600">
            Create a free account to save progress and continue where you left off.
          </p>
          <Link
            href="/sign-up"
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-pine-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pine-900 sm:w-auto"
          >
            Get started free
          </Link>
        </div>
      </div>
    </div>
  )
}
