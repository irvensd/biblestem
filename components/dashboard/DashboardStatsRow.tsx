import { formatStudyMinutes, type ProgressTotals } from '@/lib/dashboard-mock-data'

export function DashboardStatsRow({ progress }: { progress: ProgressTotals }) {
  const cells = [
    ['Current streak', progress.streakDays === 1 ? '1 day' : progress.streakDays + ' days'],
    ['Lessons completed', progress.lessonsCompleted],
    ['Total study time', formatStudyMinutes(progress.totalMinutes)],
    ['Studies started', progress.studiesStarted],
    ['Studies completed', progress.studiesCompleted],
  ] as const

  return (
    <dl className="bs-metrics" aria-label="Your progress">
      {cells.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
