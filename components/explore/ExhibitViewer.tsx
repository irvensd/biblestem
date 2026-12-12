'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Icon } from './Icon'
import { sources, type Activity, type Source } from '@/lib/explore/exhibits'
import { collections, type Topic } from '@/lib/explore/collections'

export function Sources({ refs }: { refs: Source[] }) {
  return (
    <ul className="bs-sources">
      {refs.map((id) => (
        <li key={id}>
          <a href={sources[id][1]} target="_blank" rel="noopener noreferrer">
            {sources[id][0]}
            <Icon name="external" size={15} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function CompareReadings() {
  const [mode, setMode] = useState(0)
  return (
    <div className="bs-compare">
      <div className="bs-eyebrow">Isaiah 53:11 · Reading summaries</div>
      <div className="bs-choices">
        {['Both readings', 'Scrolls', 'Masoretic'].map((name, i) => (
          <button key={name} onClick={() => setMode(i)} aria-pressed={mode === i}>
            {name}
          </button>
        ))}
      </div>
      <div className="bs-pair" aria-live="polite">
        {mode !== 2 && (
          <div>
            <strong>Dead Sea Scrolls</strong>
            <p>
              The servant sees <mark>light</mark> after suffering.
            </p>
          </div>
        )}
        {mode !== 1 && (
          <div>
            <strong>Masoretic Text</strong>
            <p>
              The servant sees the result of suffering. <mark>Light is absent.</mark>
            </p>
          </div>
        )}
      </div>
      <small>
        Paraphrases from the NIV textual notes. These are not images or literal transcriptions of
        the witnesses.
      </small>
    </div>
  )
}

function RouteDiagram({ index, select }: { index: number; select: (i: number) => void }) {
  return (
    <div className="bs-map">
      <svg viewBox="0 0 540 320" preserveAspectRatio="none" width="100%" height="100%" aria-hidden>
        <defs>
          <pattern id="ridge" width="47" height="31" patternUnits="userSpaceOnUse">
            <path d="m8 19 8-9 9 9-3-4 4-3 6 7" stroke="#8d8a5d" opacity=".24" fill="none" />
          </pattern>
        </defs>
        <path fill="#e9dfbf" d="M0 0h540v320H0z" />
        <path fill="#cbd0ab" d="M260 320Q230 250 331 188T330 0H440Q492 169 433 196T349 320Z" />
        <path fill="url(#ridge)" d="M0 0h540v320H0z" />
        <path
          fill="#8dbab9"
          d="M0 0h135Q122 50 92 104T42 209L0 242ZM497 165q-20 15-13 36t-12 58l-11 27 6 34h14q-8-36 8-51t17-50l2-54z"
        />
        <path
          d="M150 236 Q284 205 364 99"
          stroke="#875321"
          strokeWidth="3"
          fill="none"
          strokeDasharray="7 6"
        />
        <text x="29" y="39" fontSize="14" fill="#214f51" fontFamily="Georgia" fontStyle="italic">
          Sea
        </text>
        <text x="225" y="125" letterSpacing="5" fontSize="16" fill="#806638">
          JUDAH
        </text>
        <path d="m485 50 8-24 8 24-8-7z" fill="#375650" />
        <text x="487" y="66" fontSize="13" fill="#375650">
          N
        </text>
      </svg>
      {['Lachish', 'Jerusalem'].map((city, i) => (
        <button
          key={city}
          onClick={() => select(i)}
          aria-pressed={index === i}
          style={{ left: i ? '68%' : '27%', top: i ? '31%' : '74%' }}
        >
          <Icon name="pin" size={16} />
          {city}
        </button>
      ))}
      <small>Schematic · Route illustrative · Not to scale</small>
    </div>
  )
}

export function PassageGraph({
  index,
  select,
  items,
}: {
  index: number
  select: (i: number) => void
  items: Activity['items']
}) {
  return (
    <div className="bs-graph">
      <svg aria-hidden width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {items.map((item, i) => (
          <line
            key={item.label}
            x1="50"
            y1="50"
            x2={i % 2 ? 77 : 23}
            y2={i > 1 ? 81 : 19}
            stroke={i === index ? '#1d6757' : '#aabcb4'}
            strokeDasharray={i === index ? '' : '5 4'}
            strokeWidth={i === index ? 2.5 : 1.4}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span>Suffering</span>
      {items.map((item, i) => (
        <button
          key={item.label}
          aria-pressed={index === i}
          onClick={() => select(i)}
          style={{ left: i % 2 ? '77%' : '23%', top: i > 1 ? '81%' : '19%' }}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function Checkpoint({ check }: { check: Activity['check'] }) {
  const [answer, setAnswer] = useState<number>()
  return (
    <section className="bs-checkpoint">
      <div className="bs-eyebrow">Check your understanding</div>
      <h3>{check.question}</h3>
      <div className="bs-options">
        {check.answers.map((a, i) => (
          <button key={a} aria-pressed={answer === i} onClick={() => setAnswer(i)}>
            <span>{String.fromCharCode(65 + i)}</span>
            {a}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answer !== undefined && (
          <p>
            <strong>{answer === check.correct ? 'Correct. ' : 'Look again. '}</strong>
            {check.why}
          </p>
        )}
      </div>
    </section>
  )
}

export function ExhibitViewer({ topic, activity }: { topic: Topic; activity: Activity }) {
  const [index, select] = useState(0)
  const item = activity.items[index]
  const next = collections.find((c) => c.slug === activity.next)!
  return (
    <>
      <div className="bs-workspace">
        <section className="bs-pane">
          <div className="bs-row">
            <strong>
              {topic === 'maps'
                ? 'Judah · Isaiah 36'
                : topic === 'connections'
                  ? 'Thematic connections'
                  : 'Explore the collection'}
            </strong>
            <small>
              {index + 1} / {activity.items.length}
            </small>
          </div>
          {topic === 'maps' ? (
            <RouteDiagram index={index} select={select} />
          ) : topic === 'connections' ? (
            <PassageGraph items={activity.items} index={index} select={select} />
          ) : (
            <div className={topic === 'timeline' ? 'bs-milestones' : 'bs-choices'}>
              {activity.items.map((s, i) => (
                <button aria-pressed={index === i} key={s.label} onClick={() => select(i)}>
                  {s.label}
                  {topic === 'timeline' && <span>{s.title}</span>}
                </button>
              ))}
            </div>
          )}
          {item.refs.includes('witnesses') && item.kind === 'Textual evidence' && (
            <CompareReadings />
          )}
          <div className="bs-detail" aria-live="polite">
            <div className="bs-kind">{item.kind}</div>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <blockquote>{item.question}</blockquote>
          </div>
          <div className="bs-row">
            <button
              className="bs-button bs-outline"
              disabled={!index}
              onClick={() => select(index - 1)}
            >
              Previous
            </button>
            {index < activity.items.length - 1 ? (
              <button className="bs-button" onClick={() => select(index + 1)}>
                Next <Icon name="arrow" size={17} />
              </button>
            ) : (
              <a className="bs-button" href="#checkpoint">
                Try the question
              </a>
            )}
          </div>
        </section>
        <aside>
          <div className="bs-pane">
            <div className="bs-eyebrow">
              <Icon name="book" size={17} />
              Source notes
            </div>
            <h3>See for yourself</h3>
            <Sources refs={item.refs} />
            <p className="bs-caption">
              Open the source in a new tab. Compare its wording with the explanation here.
            </p>
          </div>
          <Link className="bs-pane bs-next" href={'/explore/' + next.slug}>
            <div className="bs-eyebrow">Related collection</div>
            <div className="bs-row">
              <h3>{next.title}</h3>
              <Icon name="arrow" />
            </div>
          </Link>
        </aside>
      </div>
      <div id="checkpoint" className="bs-workspace">
        <div className="bs-pane">
          <Checkpoint check={activity.check} />
        </div>
        <aside>
          <div className="bs-pane bs-dark">
            <div className="bs-eyebrow">Apologetics Arena</div>
            <h3>Build your own response</h3>
            <p>Practice explaining the evidence in your own words.</p>
            <Link
              href={
                '/arena?topic=' +
                (['timeline', 'maps', 'context', 'evidence'].includes(topic)
                  ? 'lachish'
                  : topic === 'connections'
                    ? 'suffering'
                    : 'isaiah')
              }
              className="bs-link"
            >
              Start practice <Icon name="arrow" />
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}
