import { AcademyBanner } from '@/components/explore/AcademyBanner'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { activities } from '@/lib/explore/exhibits'
import { collections } from '@/lib/explore/collections'
import { ExhibitViewer } from '@/components/explore/ExhibitViewer'
import { Icon } from '@/components/explore/Icon'

type Props = { params: Promise<{ topic: string }> }
async function getCollection({ params }: Props) {
  const { topic } = await params
  return collections.find((c) => c.slug === topic) ?? notFound()
}
export function generateStaticParams() {
  return collections.map((c) => ({ topic: c.slug }))
}
export async function generateMetadata(props: Props) {
  const collection = await getCollection(props)
  return { title: collection.title + ' · BibleStem', description: collection.description }
}
export default async function TopicPage(props: Props) {
  const c = await getCollection(props)
  const activity = activities[c.slug]
  return (
    <div className="academy">
      <AcademyBanner art={c.art}>
        <Link href="/explore" className="bs-link bs-back">
          <Icon name="left" size={16} />
          All collections
        </Link>
        <h1>{c.title}</h1>
        <p className="bs-lead">{activity.prompt}</p>
      </AcademyBanner>
      <div className="bs-wrap">
        <ExhibitViewer key={c.slug} activity={activity} topic={c.slug} />
      </div>
    </div>
  )
}
