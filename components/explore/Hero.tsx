'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from './Icon'
import { artUrl } from '@/lib/explore/collections'

const slides = [
  {
    art: 'jerusalem',
    place: 'Ancient Jerusalem',
    line: 'Explore the world',
    emphasis: 'of the Bible.',
    body: 'Discover Scripture through interactive timelines, biblical maps, ancient manuscripts, and guided studies.',
    action: 'Start exploring',
    href: '/explore',
  },
  {
    art: 'manuscripts',
    place: 'A scribe’s desk',
    line: 'Follow the story',
    emphasis: 'of Scripture.',
    body: 'Compare two readings in Isaiah and discover why a single word can change a translator’s decision.',
    action: 'Investigate Isaiah',
    href: '/explore/investigations',
  },
  {
    art: 'connections',
    place: 'Sea of Galilee',
    line: 'Trace a thread',
    emphasis: 'across Scripture.',
    body: 'Follow the theme of human suffering from Isaiah to the Gospels and the letters of the New Testament.',
    action: 'See connections',
    href: '/explore/connections',
  },
]
export function Hero() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  return (
    <section
      aria-label="Featured discoveries"
      aria-roledescription="carousel"
      className={'bs-hero' + (index ? ' bs-alt' : '')}
    >
      <Image
        key={slide.art}
        src={artUrl(slide.art)}
        fill
        unoptimized
        priority
        alt={'Illustration of ' + slide.place}
      />
      <div className="bs-wrap bs-stage">
        <div className="bs-intro" aria-live="polite">
          <div className="bs-eyebrow">
            <span />
            Interactive Bible study
          </div>
          <h1>
            {slide.line}
            <br />
            <em>{slide.emphasis}</em>
          </h1>
          <p>{slide.body}</p>
          <div className="bs-actions">
            <Link href={slide.href} className="bs-button">
              {slide.action}
              <Icon name="arrow" size={19} />
            </Link>
            <Link href="/studies" className="bs-button bs-outline">
              <Icon name="book" size={19} />
              Browse studies
            </Link>
          </div>
        </div>
        <div className="bs-slides">
          <span className="bs-location">
            <Icon name="pin" size={16} />
            {slide.place}
          </span>
          <button
            type="button"
            className="bs-circle"
            aria-label="Previous feature"
            onClick={() => setIndex((index + slides.length - 1) % slides.length)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className="bs-circle"
            aria-label="Next feature"
            onClick={() => setIndex((index + 1) % slides.length)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>
    </section>
  )
}
