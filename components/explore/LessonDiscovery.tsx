'use client'
import { useState } from 'react'
import Link from 'next/link'
import { CompareReadings, PassageGraph, Sources } from './ExhibitViewer'
import { Icon } from './Icon'
import { activities } from '@/lib/explore/exhibits'

export function LessonDiscovery({ compare }: { compare: boolean }) {
  const [index, select] = useState(0)
  const items = activities.connections.items
  return (
    <div className="academy bs-embedded">
      <details>
        <summary>
          {compare ? 'Compare readings of Isaiah 53:11' : 'Explore this Scripture thread'}
        </summary>
        {compare ? (
          <>
            <CompareReadings />
            <Sources refs={['witnesses']} />
          </>
        ) : (
          <>
            <PassageGraph index={index} select={select} items={items} />
            <h3>{items[index].title}</h3>
            <p>{items[index].body}</p>
            <Sources refs={items[index].refs} />
          </>
        )}
        <Link
          className="bs-link"
          target="_blank"
          href={compare ? '/explore/investigations' : '/explore/connections'}
        >
          Open full activity <Icon name="external" size={16} />
        </Link>
      </details>
    </div>
  )
}
