import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/site/PageIntro'
import { BIBLESTEM_CONTACT_EMAIL } from '@/lib/site-contact'
import { getSiteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'Privacy Policy · BibleStem',
  description:
    'How BibleStem collects and uses account information, study progress, notes, and support requests. BibleStem is for people 13 and older.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy', images: [{ url: '/logo.png', alt: 'BibleStem' }] },
}

export default function PrivacyPage() {
  const site = getSiteUrl()
  return (
    <div className="academy bs-info">
      <PageIntro
        art="history"
        eyebrow="Your data"
        title="Privacy Policy"
        description="BibleStem is a free Bible study platform. This page explains what we collect, why we collect it, and how to reach us. You must be at least 13 years old to create an account."
      />

      <div className="overflow-x-hidden pt-8 pb-14 md:pt-10 md:pb-16">
        <div className="container-shell">
          <article className="mx-auto max-w-3xl space-y-10 text-base leading-relaxed text-zinc-700">
            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Who we are</h2>
              <p className="mt-3">
                BibleStem operates the study site at {site}. Questions about this policy go to{' '}
                <a className="font-medium text-pine-800 hover:text-pine-900" href={`mailto:${BIBLESTEM_CONTACT_EMAIL}`}>
                  {BIBLESTEM_CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Age</h2>
              <p className="mt-3">
                BibleStem is not directed at children under 13. You may create an account only if you are at least 13
                years old. We do not ask for a date of birth. If we learn an account belongs to someone under 13, we
                will delete it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">What we collect</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Name and email address, when you create an account or send a support request.</li>
                <li>
                  Password, which is handled by our authentication provider (Supabase). BibleStem does not store your
                  password in plain text.
                </li>
                <li>Study progress, lesson notes, and the name shown in your dashboard greeting.</li>
                <li>
                  Arena saves your topic, difficulty, mode, stage, status, and timestamps so you can
                  resume practice. Signed-in sessions use your account when cloud storage is available.
                  Preview sessions and sessions without cloud support stay in the current browser tab.
                  BibleStem does not save or send your scratchpad text.
                </li>
                <li>
                  Support reports: the message you write, the page you were on, optional study and lesson names, and
                  basic browser details (user agent, language, and window size) so we can reproduce a bug.
                </li>
                <li>A sign-in cookie that keeps you logged in on this device.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Why we use it</h2>
              <p className="mt-3">
                We use this information to create your account, save progress and notes, show your name in the app,
                reply to support requests, and keep the site secure. Reading lessons requires a free account. There is
                no paid tier. We do not sell personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Who processes it</h2>
              <p className="mt-3">
                Account data and study records are stored with Supabase. The site may be hosted on Vercel. Those
                providers process data only so BibleStem can run. We do not use your study notes for advertising.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">How long we keep it</h2>
              <p className="mt-3">
                We keep account, progress, and note data while your account is open. Support messages are kept so we
                can fix the issue and see patterns in reports. Deleting your account removes the profile, progress, Arena history, and
                notes tied to it. Messages you already sent to support stay, without your account attached.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Download or delete your data</h2>
              <p className="mt-3">
                Signed in, open{' '}
                <Link href="/settings#settings-data" className="font-medium text-pine-800 hover:text-pine-900">
                  Settings → Your data
                </Link>{' '}
                to download a copy of your account, progress, and notes, or to delete the account. You can also change
                the email on your account from Settings. If you cannot sign in, email {BIBLESTEM_CONTACT_EMAIL} and we
                will export or delete the account for you.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Your choices</h2>
              <p className="mt-3">
                You can update your display name and email in Settings, download your data, delete your account, and
                sign out on this device. You can also read the{' '}
                <Link href="/terms" className="font-medium text-pine-800 hover:text-pine-900">
                  Terms of Use
                </Link>
                .
              </p>
            </section>
          </article>
        </div>
      </div>
    </div>
  )
}
