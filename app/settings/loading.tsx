export default function SettingsLoading() {
  return (
    <div className="min-h-[60vh] border-b border-zinc-200/80 bg-[#fcfbf7]">
      <div className="bs-wrap py-14 md:py-16">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-pine-100/80" />
        <div className="mt-4 h-4 w-72 max-w-full animate-pulse rounded bg-pine-100/60" />
        <div className="mt-10 grid gap-6">
          <div className="h-44 animate-pulse rounded-xl bg-pine-100/50" />
          <div className="h-44 animate-pulse rounded-xl bg-pine-100/45" />
          <div className="h-44 animate-pulse rounded-xl bg-pine-100/40" />
        </div>
      </div>
    </div>
  )
}
