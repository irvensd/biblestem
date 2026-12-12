import Image from 'next/image'
import type { ReactNode } from 'react'
import { artUrl } from '@/lib/explore/collections'

export function AcademyBanner({ art, children }: { art: string; children: ReactNode }) {
  return (
    <header className="bs-exhibit">
      <Image src={artUrl(art)} alt="" fill unoptimized priority />
      <div className="bs-wrap">
        {children}
        <span className="bs-caption">Artist’s illustration</span>
      </div>
    </header>
  )
}
