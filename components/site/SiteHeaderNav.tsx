'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { isSiteNavActive, useSiteNavLinks } from '@/hooks/useSiteNavLinks'
import { Icon, Wordmark } from '@/components/explore/Icon'
import { findCollections } from '@/lib/explore/collections'

export function SiteHeaderNav() {
  const { logoHref, links } = useSiteNavLinks()
  const path = usePathname()
  return (
    <>
      <Link href={logoHref} aria-label="BibleStem home">
        <Wordmark />
      </Link>
      <nav aria-label="Primary" className="bs-nav">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={isSiteNavActive(path, href) ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </>
  )
}

export function SearchControl() {
  const ref = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const results = findCollections(query)
  return (
    <>
      <button
        type="button"
        aria-label="Search BibleStem"
        className="bs-icon-btn"
        onClick={() => {
          setQuery('')
          ref.current?.showModal()
          ref.current?.querySelector('input')?.focus()
        }}
      >
        <Icon name="search" size={22} />
      </button>
      <dialog
        ref={ref}
        aria-label="Search collections"
        className="bs-search"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close()
        }}
      >
        <div>
          <div className="bs-row">
            <Icon name="search" />
            <input
              aria-label="Search collections"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search passages, places, topics…"
            />
            <button
              className="bs-icon-btn"
              aria-label="Close search"
              onClick={() => ref.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="bs-results">
            {results.map((item) => (
              <Link
                key={item.slug}
                href={'/explore/' + item.slug}
                onClick={() => ref.current?.close()}
              >
                <Icon name={item.icon} />
                {item.title}
                <Icon name="right" size={16} />
              </Link>
            ))}
            {!results.length && <p>No collections match. Try Isaiah, maps or history.</p>}
            <Link href="/studies" onClick={() => ref.current?.close()}>
              <Icon name="book" />
              Browse Bible studies
              <Icon name="right" size={16} />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  )
}
