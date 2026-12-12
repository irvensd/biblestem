import Link from 'next/link'
import { FoundationsPathSection } from '@/components/paths/FoundationsPathSection'
import { PageHeader } from '@/components/site/PageHeader'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { getOrderedFoundationPathStudies } from '@/lib/foundation-path'
import { loadCatalog, shouldShowCatalogFallbackNotice } from '@/lib/catalog/load-catalog'
import { CatalogSourceNotice } from '@/components/site/CatalogSourceNotice'

export default async function FoundationsPathPage() {
  const catalog = await loadCatalog()
  const foundationStudies = getOrderedFoundationPathStudies(catalog)

  return (
    <>
      <AcademyBanner art="connections">
        <PageHeader
          items={[
            { label: 'Home', href: '/' },
            { label: 'Paths', href: '/paths' },
            { label: 'Foundations' },
          ]}
        />
        <h1>Foundations Path</h1>
        <p className="bs-lead">
          Follow the studies in order or choose a topic from the{' '}
          <Link className="bs-link" href="/study-library">
            Study Library
          </Link>
          .
        </p>
        {shouldShowCatalogFallbackNotice(catalog) ? (
          <div className="mt-4 max-w-xl">
            <CatalogSourceNotice source={catalog.source} />
          </div>
        ) : null}
      </AcademyBanner>

      <div className="pb-16 pt-8 md:pb-24 md:pt-10">
        <div className="container-shell max-w-[68rem]">
          {foundationStudies.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-xl border border-zinc-200/90 bg-white px-6 py-12 text-center shadow-sm ring-1 ring-zinc-950/[0.03]">
              <p className="text-sm font-medium text-zinc-900">
                No foundation studies are available yet.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                When beginner Foundations studies are published to your catalog, they will appear
                here as a guided path.
              </p>
              <Link
                href="/study-library"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-pine-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-pine-900"
              >
                Open Study Library
              </Link>
            </div>
          ) : (
            <FoundationsPathSection studies={foundationStudies} />
          )}

          <div className="mx-auto mt-14 max-w-[68rem] border-t border-zinc-200/80 pt-10">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Available studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
              This Path focuses on beginner Foundations content already in the catalog. Explore
              every series, difficulty level, and path filter anytime.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/study-library"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-pine-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-pine-900"
              >
                Study Library
              </Link>
              <Link
                href="/study-library/foundations"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Foundations in Study Library
              </Link>
              <Link
                href="/paths"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                All study paths
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
