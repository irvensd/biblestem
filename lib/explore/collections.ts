import type { IconName } from '@/components/explore/Icon'

export const collections = [
  {
    slug: 'timeline',
    title: 'Biblical Timeline',
    icon: 'timeline',
    art: 'timeline',
    description: 'Trace events from ancient Judah to the age of print.',
    keywords: 'history centuries kings Isaiah Gutenberg',
  },
  {
    slug: 'maps',
    title: 'Biblical Maps',
    icon: 'maps',
    art: 'maps',
    description: 'Follow a journey from Lachish to Jerusalem.',
    keywords: 'atlas places Judah geography Hezekiah',
  },
  {
    slug: 'manuscripts',
    title: 'Manuscript Explorer',
    icon: 'manuscripts',
    art: 'manuscripts',
    description: 'Compare two readings of Isaiah 53:11.',
    keywords: 'textual variants Qumran Dead Sea Scrolls transmission',
  },
  {
    slug: 'connections',
    title: 'Scripture Connections',
    icon: 'connections',
    art: 'connections',
    description: 'See how passages connect across the Bible.',
    keywords:
      'grief Jesus suffering Isaiah 53:4 John 11:35 Hebrews 2:18 Matthew 8:17 prophecy fulfillment',
  },
  {
    slug: 'history-of-scripture',
    title: 'History of Scripture',
    icon: 'book',
    art: 'history',
    description: 'From handwritten copies to the printed Bible.',
    keywords: 'writing canon preservation Gutenberg translations',
  },
  {
    slug: 'context',
    title: 'Historical Context',
    icon: 'evidence',
    art: 'context',
    description: 'Meet the rulers behind the accounts of Judah.',
    keywords: 'Assyria Sennacherib Hezekiah Lachish historical context',
  },
  {
    slug: 'evidence',
    title: 'Evidence Explorer',
    icon: 'search',
    art: 'evidence',
    description: 'Weigh what a palace relief can tell us about a siege.',
    keywords: 'archaeology relief Lachish Assyria Nineveh',
  },
  {
    slug: 'investigations',
    title: 'Guided Investigations',
    icon: 'layers',
    art: 'investigations',
    description: 'Investigate how the text of Isaiah was handed down.',
    keywords: 'exercise preservation discovery manuscripts',
  },
] as const satisfies readonly {
  slug: string
  title: string
  icon: IconName
  art: string
  description: string
  keywords: string
}[]
export type Collection = (typeof collections)[number]
export type Topic = Collection['slug']

export function findCollections(raw: string) {
  const words = raw.trim().toLowerCase().split(/\s+/)
  return collections.filter((item) =>
    words.every((word) =>
      [item.title, item.description, item.keywords].join(' ').toLowerCase().includes(word),
    ),
  )
}
export const artUrl = (art: string) => '/explore/' + art + '.webp'
