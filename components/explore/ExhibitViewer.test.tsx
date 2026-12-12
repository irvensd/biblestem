import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { JSDOM } from 'jsdom'
import { collections } from '@/lib/explore/collections'
import { activities, sources } from '@/lib/explore/exhibits'
import { ExhibitViewer } from './ExhibitViewer'
import { LessonDiscovery } from './LessonDiscovery'

describe('Interactive collections', () => {
  for (const { slug } of collections) {
    it('links the first stop in ' + slug + ' to the correct sources and practice', () => {
      const activity = activities[slug]
      const html = renderToStaticMarkup(<ExhibitViewer topic={slug} activity={activity} />)
      const content = JSDOM.fragment(html)
      assert.equal(content.querySelector('h2')?.textContent, activity.items[0].title)
      assert.deepEqual(
        Array.from(content.querySelectorAll('.bs-sources a'), (a) => a.getAttribute('href')),
        activity.items[0].refs.map((ref) => sources[ref][1]),
      )
      assert.equal(content.querySelectorAll('#checkpoint button').length, 3)
      assert.ok(content.querySelector('a[href^="/arena?topic="]'))
      assert.ok(content.querySelector('a[href="/explore/' + activity.next + '"]'))
    })
  }
  it('separates the paraphrases in a lesson from the linked textual evidence', () => {
    const content = JSDOM.fragment(renderToStaticMarkup(<LessonDiscovery compare />))
    assert.equal(content.querySelectorAll('.bs-pair > div').length, 2)
    assert.match(content.querySelector('small')?.textContent ?? '', /Paraphrases/)
    assert.equal(content.querySelector('a')?.getAttribute('href'), sources.witnesses[1])
  })
  it('keeps the four passage controls and a separate full activity in a lesson', () => {
    const content = JSDOM.fragment(renderToStaticMarkup(<LessonDiscovery compare={false} />))
    assert.equal(content.querySelectorAll('.bs-graph button').length, 4)
    assert.ok(content.querySelector('a[href="/explore/connections"][target="_blank"]'))
  })
})
