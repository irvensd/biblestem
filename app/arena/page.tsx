import { Arena } from '@/components/arena/Arena'
import { getServerAuthUser } from '@/lib/supabase/server'
import { topics } from '@/lib/arena/training'
export const metadata = {
  title: 'Apologetics Arena · BibleStem',
  description: 'Practice giving thoughtful, evidence-based answers to questions about faith.',
}
export default async function ArenaPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const user = await getServerAuthUser()
  const selection = (await searchParams).topic
  const topic = topics.find((t) => t.id === selection)?.id
  return <Arena key={(user?.id ?? 'guest') + topic} owner={user?.id} initialTopic={topic} />
}
