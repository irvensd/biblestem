import type { Source } from '../explore/exhibits'
export const topics = [
  {
    id: 'isaiah',
    title: 'Biblical reliability',
    prompt: 'If copies of Isaiah differ, how can I trust what I read?',
    evidence: 'Compare the NIV notes on Isaiah 53:11. What changes between the two readings?',
    hint: 'Acknowledge the difference before talking about preservation. Separate the date of a copy from the date of composition.',
    limit: 'Does one difference settle how faithfully an entire book was transmitted?',
    refs: ['witnesses', 'scroll'],
    href: '/explore/manuscripts',
  },
  {
    id: 'suffering',
    title: 'The problem of suffering',
    prompt: 'If God cares about people, why does he allow suffering?',
    evidence:
      'Read John 11:32–36 alongside Hebrews 2:14–18. How is compassion expressed in each passage?',
    hint: 'Begin by listening. Distinguish an account of Jesus sharing grief from a claim about why a particular loss happened.',
    limit: 'Can these passages explain the reason for an individual tragedy?',
    refs: ['john', 'hebrews'],
    href: '/explore/connections',
  },
  {
    id: 'lachish',
    title: 'Archaeology and Scripture',
    prompt: 'Does the Lachish relief prove everything in the biblical account?',
    evidence:
      'Compare the photograph of the Lachish relief with Isaiah 36. What does each source actually describe?',
    hint: 'Distinguish a depiction of a siege from a written account of a conversation.',
    limit: 'What further evidence would you want to investigate the dialogue in Jerusalem?',
    refs: ['siege', 'isa36'],
    href: '/explore/evidence',
  },
] as const satisfies readonly {
  id: string
  title: string
  prompt: string
  evidence: string
  hint: string
  limit: string
  refs: Source[]
  href: string
}[]
export const levels = ['Beginner', 'Intermediate', 'Advanced'] as const
export const modes = ['Guided', 'Independent'] as const
export const stages = [
  'Understand the objection',
  'Weigh the evidence',
  'Practice your response',
] as const
export const goals = {
  Beginner: 'Answer in two sentences with one source.',
  Intermediate: 'Connect two sources and explain a limit of your argument.',
  Advanced:
    'Present the strongest alternative reading, weigh both sources and address a possible follow-up.',
}
export type TrainingTopic = (typeof topics)[number]['id']
export interface Session {
  id: string
  topic: TrainingTopic
  difficulty: (typeof levels)[number]
  mode: (typeof modes)[number]
  stage: number
  status: 'active' | 'paused' | 'completed' | 'abandoned'
  version: number
  updated_at: string
}
export type Move = 'advance' | 'pause' | 'resume' | 'abandon'
export function isSession(value: unknown): value is Session {
  if (!value || typeof value !== 'object') return false
  const s = value as Session
  return (
    typeof s.id === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(s.id) &&
    topics.some((t) => t.id === s.topic) &&
    levels.includes(s.difficulty) &&
    modes.includes(s.mode) &&
    Number.isInteger(s.stage) &&
    s.stage >= 0 &&
    s.stage < stages.length &&
    ['active', 'paused', 'completed', 'abandoned'].includes(s.status) &&
    Number.isSafeInteger(s.version) &&
    s.version >= 0 &&
    typeof s.updated_at === 'string' &&
    Number.isFinite(Date.parse(s.updated_at))
  )
}
export function transition(row: Session, move: Move): Session {
  const update = { ...row, version: row.version + 1, updated_at: new Date().toISOString() }
  if (row.status === 'paused' && move === 'resume') return { ...update, status: 'active' }
  if ((row.status === 'paused' || row.status === 'active') && move === 'abandon')
    return { ...update, status: 'abandoned' }
  if (row.status === 'active') {
    if (move === 'pause') return { ...update, status: 'paused' }
    if (move === 'advance')
      return row.stage === stages.length - 1
        ? { ...update, status: 'completed' }
        : { ...update, stage: row.stage + 1 }
  }
  throw new Error('This session cannot make that transition.')
}
export function loadTabSessions(raw: string | null): Session[] {
  if (!raw) return []
  const rows: unknown = JSON.parse(raw)
  if (!Array.isArray(rows) || !rows.every(isSession))
    throw new Error('Unreadable practice history.')
  return rows
}
export const tabKey = (id?: string) => 'biblestem:arena:v1:' + (id ?? 'preview')
