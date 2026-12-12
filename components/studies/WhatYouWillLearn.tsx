interface WhatYouWillLearnProps {
  items: string[]
}

export function WhatYouWillLearn({ items }: WhatYouWillLearnProps) {
  if (items.length === 0) return null

  return (
    <section className="mt-8">
      <h3>What you&apos;ll learn</h3>
      <ul className="mt-5 list-none space-y-3 text-sm leading-relaxed text-zinc-700">
        {items.map((line) => (
          <li key={line} className="flex gap-3">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-pine-700" aria-hidden />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
