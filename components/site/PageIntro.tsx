import type { ReactNode } from 'react'
import { AcademyBanner } from '@/components/explore/AcademyBanner'

interface PageIntroProps {
  art: string
  eyebrow: string
  title: string
  description: ReactNode
  children?: ReactNode
}

export function PageIntro({ art, eyebrow, title, description, children }: PageIntroProps) {
  return (
    <AcademyBanner art={art}>
      <div className="bs-eyebrow">
        <span />
        {eyebrow}
      </div>
      <h1>{title}</h1>
      <div className="bs-lead">{description}</div>
      {children}
    </AcademyBanner>
  )
}
