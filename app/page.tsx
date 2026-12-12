import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { HomePageContent } from '@/components/home/HomePageContent'
import { getServerAuthUser } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'BibleStem',
  description: 'Explore Scripture through interactive maps, timelines, manuscript comparisons and guided Bible studies.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', images: [{ url: '/explore/jerusalem.webp', alt: 'BibleStem' }] },
}

export default async function HomePage() {
  const user = await getServerAuthUser()
  if (user) redirect('/dashboard')
  return <HomePageContent />
}
