export default function LessonReaderLoading() {
  return (
    <div className="min-h-[100dvh] bg-[#fcfbf7]">
      <div className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#fcfbf7]/95 backdrop-blur-sm">
        <div className="h-1 w-full rounded-none bg-pine-100/80">
          <div className="h-1 w-[35%] bg-pine-800/40" />
        </div>
        <div className="bs-wrap py-4">
          <div className="h-4 w-28 animate-pulse rounded bg-pine-100/60" />
          <div className="mt-3 h-7 max-w-sm animate-pulse rounded-lg bg-pine-100/80" />
          <div className="mt-2 h-4 w-40 animate-pulse rounded bg-pine-100/55" />
        </div>
      </div>
      <div className="bs-wrap py-8">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="h-4 w-full animate-pulse rounded bg-pine-100/50" />
          <div className="h-4 w-[92%] animate-pulse rounded bg-pine-100/45" />
          <div className="h-4 w-[88%] animate-pulse rounded bg-pine-100/45" />
          <div className="h-32 animate-pulse rounded-xl bg-pine-100/40" />
        </div>
      </div>
    </div>
  )
}
