import { Wordmark } from '@/components/explore/Icon'
import Link from 'next/link'
import { ContactEmailLink } from '@/components/site/ContactEmailLink'
import { SiteFooterProductLinks } from '@/components/site/SiteFooterProductLinks'
import { BIBLESTEM_THREADS_URL } from '@/lib/site-external-links'
import { REPORT_ISSUE_LINK_CLASSNAME, supportReportHref } from '@/lib/support/report-issue-href'
const ministryLinks = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  ...(BIBLESTEM_THREADS_URL
    ? [{ href: BIBLESTEM_THREADS_URL, label: 'BibleStem Threads', external: true }]
    : []),
  { href: '/donate', label: 'Donate' },
]

export function SiteFooter() {
  return (
    <footer className="bs-footer">
      <div className="bs-wrap bs-footer-grid">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-sm outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-pine-800"
          >
            <Wordmark />
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-600">
            Explore Scripture through guided studies, interactive exhibits, and historical sources.
            All studies are free with an account.
          </p>
        </div>
        <div>
          <h2>Learn</h2>
          <SiteFooterProductLinks />
        </div>
        <div>
          <h2>Help</h2>
          <ul className="mt-2 space-y-2">
            <li>
              <Link
                href={supportReportHref({ type: 'bug' })}
                className={REPORT_ISSUE_LINK_CLASSNAME}
              >
                Report an issue
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-zinc-600 hover:text-zinc-900">
                Contact us
              </Link>
            </li>
            <li>
              <ContactEmailLink
                showAddress
                subject="BibleStem inquiry"
                className="text-sm text-zinc-600 hover:text-zinc-900"
              />
            </li>
          </ul>
        </div>
        <div>
          <h2>Ministry</h2>
          <ul className="mt-3 space-y-2">
            {ministryLinks.map((link) => (
              <li key={link.href}>
                {'external' in link && link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-zinc-600 hover:text-zinc-900"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="text-sm text-zinc-600 hover:text-zinc-900">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-zinc-200">
        <div className="bs-wrap flex flex-wrap items-center gap-x-4 gap-y-2 py-5 text-sm">
          <span>© {new Date().getFullYear()} BibleStem. Deep Bible study made simple.</span>
          <Link href="/privacy" className="hover:text-zinc-900">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-zinc-900">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  )
}
