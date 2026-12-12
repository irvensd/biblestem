'use client'

import Link from 'next/link'
import { GuestActions } from '@/components/site/GuestActions'
import { useDemoAuth } from '@/components/auth/DemoAuthProvider'
import { dashboardDisplayName } from '@/lib/dashboard-mock-data'

export function HeaderAuthControls() {
  const { user, isReady, logout } = useDemoAuth()

  if (!isReady) {
    return (
      <div className="hidden items-center gap-1.5 sm:gap-2 lg:flex">
        <span
          className="inline-flex h-9 min-w-[3rem] items-center justify-center rounded-xl bg-pine-100/80 sm:min-w-[4.5rem]"
          aria-hidden
        />
        <span
          className="inline-flex h-9 min-w-[4rem] items-center justify-center rounded-xl bg-pine-100/80 sm:min-w-[6.5rem]"
          aria-hidden
        />
      </div>
    )
  }

  if (user) {
    const displayLabel = dashboardDisplayName(user.email, user.firstName)
    return (
      <div className="hidden max-w-none items-center justify-end gap-2 border-l border-pine-200/90 pl-4 lg:flex lg:gap-3 lg:pl-5">
        <span
          className="max-w-[11rem] truncate text-sm font-semibold text-pine-800 xl:max-w-[11rem] max-lg:hidden lg:max-w-[6rem]"
          title={user.email}
        >
          {displayLabel}
        </span>
        <Link
          href="/settings"
          prefetch
          className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-pine-900 transition-colors hover:bg-pine-100 hover:text-pine-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-800 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50"
        >
          Settings
        </Link>
        <button
          type="button"
          onClick={() => {
            void (async () => {
              await logout({ navigateTo: '/' })
            })()
          }}
          className="min-h-[44px] min-w-[44px] rounded-lg px-2 py-2 text-sm font-medium text-pine-900 transition-colors hover:bg-pine-100 hover:text-pine-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-800 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 sm:min-w-0 sm:px-3"
        >
          Sign out
        </button>
      </div>
    )
  }

  return (
    <div className="hidden items-center gap-1 sm:gap-2 lg:flex">
      <GuestActions />
    </div>
  )
}
