import { READER_FOCUS_RING } from '@/components/lessons/lesson-reader-focus'

export type LessonNavigationProps = {
  continueLabel: string
  onContinue: () => void
  showPrevious: boolean
  onPrevious: () => void
  /** When true, disables Continue (e.g. required quiz not yet passed). */
  continueDisabled?: boolean
}

const btnBase = `inline-flex min-h-11 w-full items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-200 ${READER_FOCUS_RING}`

/** Global previous / continue control for the guided lesson reader. */
export function LessonNavigation({
  continueLabel,
  onContinue,
  showPrevious,
  onPrevious,
  continueDisabled = false,
}: LessonNavigationProps) {
  return (
    <div className="pt-5">
      <div className="w-full max-w-[720px]">
        {showPrevious ? (
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-[38fr_62fr]">
            <button
              type="button"
              onClick={onPrevious}
              className={`${btnBase} min-w-0 border border-zinc-200/90 bg-white px-4 text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50/80`}
            >
              Previous step
            </button>
            <button
              type="button"
              onClick={onContinue}
              disabled={continueDisabled}
              aria-disabled={continueDisabled}
              className={`${btnBase} min-w-0 bg-pine-800 px-5 text-white hover:bg-pine-900 disabled:pointer-events-none disabled:opacity-50`}
            >
              {continueLabel}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onContinue}
            disabled={continueDisabled}
            aria-disabled={continueDisabled}
            className={`${btnBase} w-full bg-pine-800 px-5 text-white hover:bg-pine-900 disabled:pointer-events-none disabled:opacity-50`}
          >
            {continueLabel}
          </button>
        )}
      </div>
    </div>
  )
}
