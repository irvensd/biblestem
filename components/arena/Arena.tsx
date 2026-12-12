'use client'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Sources } from '@/components/explore/ExhibitViewer'
import { Icon } from '@/components/explore/Icon'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import {
  topics,
  levels,
  modes,
  goals,
  stages,
  transition,
  tabKey,
  isSession,
  loadTabSessions,
  type TrainingTopic,
  type Session,
  type Move,
} from '@/lib/arena/training'

type Props = { owner?: string; initialTopic?: TrainingTopic }
export function Arena(props: Props) {
  const { user, isReady } = useDemoAuth()
  if (!isReady) return <div className="bs-wrap bs-section">Opening Arena…</div>
  if (user?.id !== props.owner)
    return (
      <div className="bs-wrap bs-section">
        Your sign-in changed.{' '}
        <a className="bs-link" href="/arena">
          Reopen Arena
        </a>
      </div>
    )
  return <Workspace key={props.owner ?? 'preview'} {...props} />
}

function Workspace({ owner, initialTopic }: Props) {
  const [rows, setRows] = useState<Session[]>([])
  const [focused, setFocused] = useState<string>()
  const [topic, choose] = useState<TrainingTopic>(initialTopic ?? 'isaiah')
  const [difficulty, setLevel] = useState<Session['difficulty']>('Beginner')
  const [mode, setMode] = useState<Session['mode']>('Guided')
  const [store, setStore] = useState<'loading' | 'cloud' | 'tab' | 'memory' | 'failed'>('loading')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [abandon, setAbandon] = useState(false)
  const [note, setNote] = useState('')
  const [reveal, setReveal] = useState(false)
  const busy = useRef(false)
  const current = rows.find((row) => row.id === focused)
  const item = topics.find((t) => t.id === (current?.topic ?? topic))!
  const ready = store !== 'loading' && store !== 'failed'
  const key = tabKey(owner)
  useEffect(() => {
    let live = true
    async function load() {
      if (owner) {
        const db = getSupabaseBrowserClient()
        if (!db) throw new Error()
        const { data, error } = await db
          .from('arena_sessions')
          .select('*')
          .eq('user_id', owner)
          .order('updated_at', { ascending: false })
          .limit(50)
        if (!live) return
        if (!error && data && data.every(isSession)) {
          setRows(data)
          setStore('cloud')
          return
        }
        if (error?.code !== 'PGRST205' && error?.code !== '42P01') throw new Error()
      }
      try {
        const saved = loadTabSessions(sessionStorage.getItem(key))
        if (live) {
          setRows(saved)
          setStore('tab')
        }
      } catch {
        if (live) setStore('memory')
      }
    }
    void load().catch(() => {
      if (live) setStore('failed')
    })
    return () => {
      live = false
    }
  }, [key, owner])

  function open(id?: string) {
    setFocused(id)
    setNote('')
    setReveal(false)
    setError('')
    window.scrollTo(0, 0)
  }
  async function save(next: Session, prior?: Session) {
    if (!ready || busy.current) return
    busy.current = true
    setPending(true)
    setError('')
    try {
      let saved = next
      if (store === 'cloud') {
        const db = getSupabaseBrowserClient()
        if (!db || !owner) throw new Error()
        const query = prior
          ? db
              .from('arena_sessions')
              .update({ stage: next.stage, status: next.status, version: next.version })
              .eq('id', prior.id)
              .eq('version', prior.version)
              .eq('user_id', owner)
          : db.from('arena_sessions').insert({
              id: next.id,
              user_id: owner,
              topic: next.topic,
              difficulty: next.difficulty,
              mode: next.mode,
            })
        const { data, error } = await query.select('*').single()
        if (error || data?.user_id !== owner || !isSession(data)) throw new Error()
        saved = data
      }
      const list = [saved, ...rows.filter((r) => r.id !== saved.id)].slice(0, 50)
      if (store === 'tab') {
        try {
          sessionStorage.setItem(key, JSON.stringify(list))
        } catch {
          setStore('memory')
        }
      }
      setRows(list)
      setAbandon(false)
      if (saved.status === 'active' && prior?.status === 'active') {
        setReveal(false)
        window.scrollTo(0, 0)
      } else open(saved.status === 'paused' || saved.status === 'abandoned' ? undefined : saved.id)
    } catch {
      setAbandon(false)
      setError(
        'Could not confirm this save. Check your connection and reload to see the latest saved stage.',
      )
    } finally {
      busy.current = false
      setPending(false)
    }
  }
  function move(row: Session, action: Move) {
    void save(transition(row, action), row)
  }
  const start = () =>
    void save({
      topic,
      difficulty,
      mode,
      id: crypto.randomUUID(),
      stage: 0,
      status: 'active',
      version: 0,
      updated_at: new Date().toISOString(),
    })
  const available = rows.filter((s) => s.status === 'active' || s.status === 'paused')
  const completed = rows.filter((s) => s.status === 'completed')
  return (
    <div className="academy">
      <AcademyBanner art="investigations">
        <div className="bs-eyebrow">
          <span />
          {owner ? 'Practice studio' : 'Practice preview'}
        </div>
        <h1>Apologetics Arena</h1>
        <p className="bs-lead">
          Practice answering a difficult question with care. Work through three stages at your own
          pace.
        </p>
      </AcademyBanner>
      <div className="bs-wrap">
        {!ready && (
          <p role="status">
            {store === 'failed' ? (
              <>
                Practice history is unavailable.{' '}
                <a className="bs-link" href="/arena">
                  Retry
                </a>
              </>
            ) : (
              'Loading practice history…'
            )}
          </p>
        )}
        {error && (
          <p role="alert" className="bs-note">
            {error} <a href="/arena">Reload</a>
          </p>
        )}
        {ready && (
          <div className="bs-workspace">
            <section className="bs-pane">
              {!current ? (
                <>
                  <h2>Set up your practice</h2>
                  <fieldset>
                    <legend>Choose a topic</legend>
                    <div className="bs-options">
                      {topics.map((t) => (
                        <button
                          key={t.id}
                          disabled={pending}
                          aria-pressed={topic === t.id}
                          onClick={() => choose(t.id)}
                        >
                          <Icon
                            name={
                              t.id === 'isaiah'
                                ? 'manuscripts'
                                : t.id === 'lachish'
                                  ? 'evidence'
                                  : 'connections'
                            }
                          />
                          {t.title}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <p>{item.prompt}</p>
                  <fieldset>
                    <legend>Difficulty</legend>
                    <div className="bs-choices">
                      {levels.map((l) => (
                        <button
                          disabled={pending}
                          key={l}
                          aria-pressed={l === difficulty}
                          onClick={() => setLevel(l)}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                    <small>{goals[difficulty]}</small>
                  </fieldset>
                  <fieldset>
                    <legend>Training mode</legend>
                    <div className="bs-choices">
                      {modes.map((m) => (
                        <button
                          disabled={pending}
                          key={m}
                          aria-pressed={m === mode}
                          onClick={() => setMode(m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    <small>
                      {mode === 'Guided'
                        ? 'Get a coaching prompt at each stage.'
                        : 'Try each stage on your own. Reveal guidance when needed.'}
                    </small>
                  </fieldset>
                  <button className="bs-button" disabled={pending} onClick={start}>
                    {pending ? 'Saving…' : 'Start training'}
                    <Icon name="arrow" />
                  </button>
                </>
              ) : current.status === 'completed' ? (
                <>
                  <div className="bs-eyebrow">
                    <Icon name="check" />
                    Practice completed
                  </div>
                  <h2>{item.title}</h2>
                  <p>
                    {current.difficulty} · {current.mode} · All three stages
                  </p>
                  <div className="bs-detail">
                    <blockquote>{item.prompt}</blockquote>
                    <p>{item.hint}</p>
                  </div>
                  <div className="bs-actions">
                    <button className="bs-button" onClick={() => open()}>
                      Back to Arena
                    </button>
                    <Link className="bs-button bs-outline" href={item.href}>
                      Explore sources
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <div className="bs-eyebrow">
                    Stage {current.stage + 1} of 3 · {current.difficulty} · {current.mode}
                  </div>
                  <h2>{stages[current.stage]}</h2>
                  <div className="bs-detail">
                    <blockquote>{item.prompt}</blockquote>
                    <p>
                      {
                        [
                          'Restate the concern in terms the other person would recognize.',
                          item.evidence,
                          goals[current.difficulty],
                        ][current.stage]
                      }
                    </p>
                  </div>
                  {current.mode === 'Guided' || reveal ? (
                    <div className="bs-coach">
                      {
                        [
                          item.hint,
                          item.limit,
                          'Read your answer aloud. Did you address the concern, cite evidence and acknowledge uncertainty?',
                        ][current.stage]
                      }
                    </div>
                  ) : (
                    <button onClick={() => setReveal(true)} className="bs-link">
                      Reveal coaching prompt
                    </button>
                  )}
                  <label className="bs-draft">
                    Private scratchpad (optional)
                    <textarea
                      placeholder="Write a thought here, or practice aloud…"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      maxLength={3000}
                    />
                  </label>
                  <small>
                    Your setup and stage are tracked. Scratchpad text clears when you pause, finish
                    or leave this page.
                  </small>
                  <div className="bs-actions bs-training-actions">
                    <button
                      className="bs-button"
                      disabled={pending}
                      onClick={() => move(current, 'advance')}
                    >
                      {current.stage === 2 ? 'Finish practice' : 'Next stage'}
                      <Icon name="arrow" />
                    </button>
                    <button
                      disabled={pending}
                      className="bs-button bs-outline"
                      onClick={() => move(current, 'pause')}
                    >
                      Pause
                    </button>
                    <button disabled={pending} className="bs-link" onClick={() => setAbandon(true)}>
                      Abandon
                    </button>
                  </div>
                  <ConfirmDialog
                    open={abandon}
                    title="Abandon practice?"
                    description="Your progress in this session and scratchpad will be lost."
                    confirmLabel="Abandon session"
                    cancelLabel="Keep practicing"
                    variant="destructive"
                    pending={pending}
                    onCancel={() => setAbandon(false)}
                    onConfirm={() => move(current, 'abandon')}
                  />
                </>
              )}
            </section>
            <aside>
              {current ? (
                <div className="bs-pane">
                  <h3>Evidence for practice</h3>
                  <Sources refs={[...item.refs]} />
                  <Link href={item.href} target="_blank" className="bs-link">
                    Open explorer <Icon name="external" />
                  </Link>
                </div>
              ) : (
                <div className="bs-pane">
                  <h3>Recent practice</h3>
                  <p>
                    {completed.length} completed · {available.length} open
                  </p>
                  {!rows.length && <p>Start a session to see your progress here.</p>}
                  {available.map((r) => (
                    <button
                      key={r.id}
                      className="bs-session"
                      disabled={pending}
                      onClick={() => (r.status === 'paused' ? move(r, 'resume') : open(r.id))}
                    >
                      <strong>{topics.find((t) => t.id === r.topic)?.title}</strong>
                      <small>
                        {r.difficulty} · {r.mode} · Stage {r.stage + 1}
                      </small>
                      <span className="bs-link">
                        Resume <Icon name="arrow" size={15} />
                      </span>
                    </button>
                  ))}
                  {completed.map((r) => (
                    <button key={r.id} className="bs-session" onClick={() => open(r.id)}>
                      <strong>{topics.find((t) => t.id === r.topic)?.title}</strong>
                      <small>Completed · {new Date(r.updated_at).toLocaleDateString()}</small>
                    </button>
                  ))}
                </div>
              )}
              <div className="bs-pane bs-next">
                <h3>
                  {store === 'cloud'
                    ? 'Saved to your account'
                    : store === 'tab'
                      ? 'Saved in this tab'
                      : 'Temporary practice'}
                </h3>
                <p>
                  {store === 'cloud'
                    ? 'Your last 50 sessions are shown. Your answers stay private.'
                    : store === 'tab'
                      ? 'Session progress lasts until you close this tab. Cloud saving is unavailable in this preview.'
                      : 'Storage is unavailable. Leaving will end your session.'}
                </p>
                {!owner && (
                  <Link href="/sign-in?redirect=%2Farena" className="bs-link">
                    Sign in to BibleStem <Icon name="arrow" />
                  </Link>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
