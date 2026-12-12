import Link from 'next/link'
import { AcademyBanner } from '@/components/explore/AcademyBanner'
import { Icon } from '@/components/explore/Icon'
import { getGreetingPeriod, greetingLabel } from '@/lib/dashboard-mock-data'

export function DashboardHeader({
  userName,
  resumeHref,
  resumeLabel,
}: {
  userName: string
  resumeHref: string
  resumeLabel: string
}) {
  return (
    <AcademyBanner art="connections">
      <div className="bs-eyebrow">
        <span />
        Your dashboard
      </div>
      <h1>
        {greetingLabel(getGreetingPeriod())}, <em>{userName}</em>
      </h1>
      <div className="bs-actions mt-6">
        <Link className="bs-button" href={resumeHref}>
          {resumeLabel} <Icon name="arrow" size={18} />
        </Link>
        <Link className="bs-button bs-outline" href="/explore">
          <Icon name="compass" size={18} />
          Explore
        </Link>
      </div>
    </AcademyBanner>
  )
}
