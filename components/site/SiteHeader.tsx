import { HeaderAuthControls } from '@/components/site/HeaderAuthControls'
import { MobileNavDrawer } from '@/components/site/MobileNavDrawer'
import { SiteHeaderNav, SearchControl } from '@/components/site/SiteHeaderNav'

export function SiteHeader() {
  return (
    <header className="bs-header">
      <div className="bs-wrap bs-bar">
        <SiteHeaderNav />
        <div className="bs-account">
          <SearchControl />
          <HeaderAuthControls />
          <MobileNavDrawer />
        </div>
      </div>
    </header>
  )
}
