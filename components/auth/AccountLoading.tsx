export function AccountLoading() {
  return (
    <div role="status" className="grid gap-5 motion-safe:animate-pulse">
      <span className="sr-only">Loading account…</span>
      <div className="h-12 rounded-lg bg-pine-100" />
      <div className="h-12 rounded-lg bg-pine-100" />
    </div>
  )
}
