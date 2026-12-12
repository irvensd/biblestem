import Link from 'next/link'
import { Hero } from '@/components/explore/Hero'
import { CollectionGrid, Feature } from '@/components/explore/CollectionGrid'
import { Icon } from '@/components/explore/Icon'

export function HomePageContent() {
  return (
    <div className="academy">
      <Hero />
      <section className="bs-wrap bs-section" id="discover">
        <div className="bs-row bs-heading">
          <h2>Explore by topic</h2>
          <Link href="/explore" className="bs-link">
            View all <Icon name="arrow" size={18} />
          </Link>
        </div>
        <CollectionGrid limit={4} />
      </section>
      <section className="bs-wrap bs-section bs-feature-grid">
        <Feature
          art="history"
          label="Guided investigation"
          title="How did Isaiah reach us?"
          text="Follow the clues from an ancient scroll to a modern translation."
          href="/explore/investigations"
          action="Begin investigation"
        />
        <Feature
          art="investigations"
          label="Apologetics Arena"
          title="Practice what you believe."
          text="Consider a difficult question, weigh the evidence and build a thoughtful response."
          href="/arena"
          action="Enter the Arena"
        />
      </section>
    </div>
  )
}
