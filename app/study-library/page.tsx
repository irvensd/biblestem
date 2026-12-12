import { StudyLibraryClient } from '@/app/study-library/StudyLibraryClient'
import { CatalogSourceNotice } from '@/components/site/CatalogSourceNotice'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { loadCatalog, shouldShowCatalogFallbackNotice } from '@/lib/catalog/load-catalog'

type StudyLibraryPageProps = {
  searchParams: Promise<{ path?: string | string[] }>
}

export default async function StudyLibraryPage(_props: StudyLibraryPageProps) {
  const catalog = await loadCatalog()
  const showCatalogFallback = shouldShowCatalogFallbackNotice(catalog)
  return (
    <div className="academy bs-studies">
      <AcademyBanner art="history">
        <div className="bs-eyebrow">
          <span />
          Your studies
        </div>
        <h1>Study Library</h1>
        <p className="bs-lead">Browse by track, search by topic or continue along a guided path.</p>
        {showCatalogFallback ? (
          <div className="mt-4 max-w-xl">
            <CatalogSourceNotice source={catalog.source} />
          </div>
        ) : null}
      </AcademyBanner>

      <div className="bs-wrap">
        <StudyLibraryClient paths={catalog.paths} allSeries={catalog.allSeries} />
      </div>
    </div>
  )
}
