import Image from 'next/image'
import { Suspense, type ReactNode } from 'react'
import { sources } from '@/lib/explore/exhibits'
import { AccountLoading } from './AccountLoading'
import { Icon } from '@/components/explore/Icon'
import { artUrl } from '@/lib/explore/collections'

const scenes = {
  lake: {
    art: 'connections',
    quote: 'Be still, and know that I am God.',
    source: sources.psalm46,
  },
  city: {
    art: 'jerusalem',
    quote: 'Your word is a lamp to my feet and a light to my path.',
    source: sources.psalm119,
  },
}

type AccountPageProps = {
  scene?: keyof typeof scenes
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

export function AccountPage({
  scene = 'lake',
  eyebrow,
  title,
  description,
  children,
}: AccountPageProps) {
  const {
    art,
    quote,
    source: [verse, href],
  } = scenes[scene]
  return (
    <div className="academy bs-auth">
      <figure className="bs-auth-scene" data-scene={scene}>
        <Image src={artUrl(art)} alt="" fill priority unoptimized />
        <figcaption>
          <div className="bs-auth-ornament">
            <Icon name="book" size={26} />
          </div>
          <blockquote cite={href}>“{quote}”</blockquote>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {verse} <Icon name="external" size={14} />
          </a>
        </figcaption>
      </figure>
      <section className="bs-auth-panel" aria-labelledby="auth-title">
        <div className="bs-eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1 id="auth-title">{title}</h1>
        <p className="bs-auth-summary">{description}</p>
        <Suspense fallback={<AccountLoading />}>{children}</Suspense>
      </section>
    </div>
  )
}
