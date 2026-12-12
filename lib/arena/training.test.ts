import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { transition, isSession, tabKey, loadTabSessions, topics, type Session } from './training'
import { activities, sources } from '../explore/exhibits'
import { collections, findCollections } from '../explore/collections'
import { safeNextPath } from '../auth/safe-next-path'
const first: Session = {
  id: '812b83e3-5b31-49d5-b731-c4b7cd0b948a',
  stage: 0,
  topic: 'isaiah',
  mode: 'Guided',
  difficulty: 'Beginner',
  status: 'active',
  version: 0,
  updated_at: new Date().toISOString(),
}
describe('Arena', () => {
  it('pauses and resumes at the same stage with a new revision', () => {
    const paused = transition(transition(first, 'advance'), 'pause')
    assert.throws(() => transition(paused, 'advance'))
    const resumed = transition(paused, 'resume')
    assert.equal(resumed.version, 3)
    assert.equal(resumed.stage, 1)
    assert.equal(first.stage, 0)
  })
  it('makes completion and abandonment terminal', () => {
    const last = transition(transition(first, 'advance'), 'advance')
    const done = transition(last, 'advance')
    assert.equal(done.status, 'completed')
    for (const s of [
      done,
      transition(last, 'abandon'),
      transition(transition(last, 'pause'), 'abandon'),
    ]) {
      for (const move of ['pause', 'advance', 'resume', 'abandon'] as const)
        assert.throws(() => transition(s, move))
    }
  })
  it('isolates preview and member keys and rejects invalid saved data', () => {
    assert.notEqual(tabKey(), tabKey('member'))
    assert.notEqual(tabKey('a'), tabKey('b'))
    assert.deepEqual(loadTabSessions(JSON.stringify([first])), [first])
    for (const value of [
      { stage: -1 },
      { stage: 3 },
      { id: 'x' },
      { version: 0.2 },
      { mode: 'AI' },
      { topic: 'unknown' },
      { status: 'done' },
    ]) {
      assert.equal(isSession({ ...first, ...value }), false)
      assert.throws(() => loadTabSessions(JSON.stringify([{ ...first, ...value }])))
    }
  })
  it('keeps redirect targets local', () => {
    assert.equal(safeNextPath('/arena?topic=isaiah'), '/arena?topic=isaiah')
    for (const value of [
      'https://example.org',
      '//example.org',
      '/\\example.org',
      '/\n/example.org',
    ])
      assert.equal(safeNextPath(value), null)
  })
})
describe('Discovery catalog', () => {
  it('links passage references to the corresponding ESV verses and keeps textual notes separate', () => {
    for (const id of ['isa36', 'isa53', 'john', 'matthew', 'hebrews', 'kings'] as const) {
      const [label, href] = sources[id]
      assert.match(label, / · ESV$/)
      const url = new URL(href)
      assert.equal(url.origin, 'https://www.esv.org')
      assert.equal(
        decodeURIComponent(url.pathname),
        '/verses/' + label.split(' · ')[0].replace('–', '-') + '/',
      )
    }
    assert.equal(new URL(sources.witnesses[1]).searchParams.get('version'), 'NIV')
    for (const topic of topics) {
      for (const key of topic.refs) assert.ok(sources[key])
    }
  })
  it('keeps two distinct records for Lachish including the drawing and relief', () => {
    assert.ok(activities.evidence.items[0].refs.includes('siege'))
    assert.ok(activities.evidence.items[0].refs.includes('palace'))
    assert.notEqual(new URL(sources.siege[1]).hostname, new URL(sources.palace[1]).hostname)
  })

  it('provides attributed sources, checks and valid related destinations for each collection', () => {
    assert.equal(new Set(collections.map((c) => c.slug)).size, 8)
    for (const collection of collections) {
      const a = activities[collection.slug]
      assert.ok(activities[a.next])
      assert.ok(a.check.answers[a.check.correct])
      assert.ok(a.items.length > 1)
      for (const item of a.items) {
        assert.ok(item.kind && item.refs.length)
        for (const ref of item.refs) assert.equal(new URL(sources[ref][1]).protocol, 'https:')
      }
    }
    for (const t of topics) assert.ok(collections.some((c) => '/explore/' + c.slug === t.href))
  })
  it('finds a witness study from a passage reference', () => {
    assert.ok(findCollections('isaiah 53:11').some((c) => c.slug === 'manuscripts'))
    assert.equal(findCollections('nonsensequery').length, 0)
  })
})
