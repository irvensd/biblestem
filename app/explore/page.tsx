import { CollectionGrid } from '@/components/explore/CollectionGrid'
export const metadata = {
  title: 'Explore · BibleStem',
  description:
    'Discover biblical history, compare manuscripts and trace connections through Scripture.',
}

export default function Explore() {
  return (
    <div className="academy">
      <section className="bs-wrap bs-section">
        <div className="bs-eyebrow">
          <span />
          The collections
        </div>
        <h1>Explore the Bible</h1>
        <p className="bs-lead">
          Pick a collection or start with a guided investigation. Each discovery includes sources
          you can check for yourself.
        </p>
        <CollectionGrid />
        <p className="bs-caption">
          Cover paintings are illustrations. Original documents and artifacts are linked in the
          source notes.
        </p>
      </section>
    </div>
  )
}
