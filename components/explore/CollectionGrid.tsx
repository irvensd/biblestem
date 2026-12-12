import Image from 'next/image'
import Link from 'next/link'
import { collections, artUrl } from '@/lib/explore/collections'
import { Icon } from './Icon'

export function CollectionGrid({ limit }: { limit?: number }) {
  return (
    <div className="bs-collections">
      {collections.slice(0, limit).map((c) => (
        <Link className="bs-card" key={c.slug} href={'/explore/' + c.slug}>
          <div className="bs-cover">
            <Image src={artUrl(c.art)} alt="" fill unoptimized />
            <span className="bs-badge">
              <Icon name={c.icon} size={21} />
            </span>
          </div>
          <div className="bs-card-copy">
            <div className="bs-row">
              <h3>{c.title}</h3>
              <Icon name="arrow" size={18} />
            </div>
            <p>{c.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export function Feature({
  title,
  text,
  href,
  art,
  label,
  action,
}: {
  title: string
  text: string
  href: string
  art: string
  label: string
  action: string
}) {
  return (
    <Link href={href} className="bs-feature">
      <Image src={artUrl(art)} fill unoptimized alt="" />
      <div>
        <div className="bs-eyebrow">{label}</div>
        <h2>{title}</h2>
        <p>{text}</p>
        <span className="bs-link">
          {action} <Icon name="arrow" />
        </span>
      </div>
    </Link>
  )
}
