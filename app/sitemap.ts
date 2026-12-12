import type { MetadataRoute } from 'next'
import { collections } from '@/lib/explore/collections'
import { getSiteUrl } from '@/lib/site-url'

const PUBLIC_PATHS = [
  '/',
  '/explore',
  '/arena',
  '/about',
  '/contact',
  '/studies',
  '/donate',
  '/privacy',
  '/terms',
  '/sign-in',
  '/sign-up',
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl()
  const lastModified = new Date()
  return [...PUBLIC_PATHS, ...collections.map((item) => '/explore/' + item.slug)].map((path) => ({
    url: path === '/' ? site : `${site}${path}`,
    lastModified,
  }))
}
